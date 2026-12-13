import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from 'react'
import { createPortal } from 'react-dom'
import { useLocation, useNavigate } from 'react-router'
import { useToast } from '../../components/Toast'
import { gameNavState } from '../../hooks/useGameNav'
import { speak, tone } from '../../lib/audio'
import {
  currentPage,
  houseProgress,
  parseDrawing,
  segmentAt,
  serializeDrawing,
  tailSegment,
  toPaper,
  viewFor,
  visibleStrokes,
  type Action,
  type Stroke,
} from '../../lib/draw'
import { shareImage } from '../../lib/share'
import type { ToolProps } from '../ToolProps'
import d from './draw.module.css'
import Dock from './Dock'
import Icon from './icons'
import { COLORS, SIZES } from './palette'
import { DRAW_PRESETS, VERSE, type DrawPreset } from './presets'
import {
  drawDot,
  drawOverlay,
  drawSegment,
  exportImage,
  fit,
  redraw,
  type Surface,
} from './render'
import Status, { type StatusInfo } from './Status'

/** Die Zeichnung bleibt für die Sitzung erhalten, je Spiel. */
const STORE_KEY = 'play-app:draw:'

function load(id: string): Action[] {
  try {
    return parseDrawing(sessionStorage.getItem(STORE_KEY + id))
  } catch {
    return []
  }
}

function save(id: string, actions: readonly Action[]) {
  try {
    const text = serializeDrawing(actions)
    if (text) sessionStorage.setItem(STORE_KEY + id, text)
    else sessionStorage.removeItem(STORE_KEY + id)
  } catch {
    // Speicher voll oder gesperrt (privater Modus): dann eben nicht.
  }
}

interface Snap extends StatusInfo {
  undo: boolean
  page: string | undefined
}

function snapshot(
  actions: readonly Action[],
  preset: DrawPreset,
  drawing: boolean,
): Snap {
  const strokes = visibleStrokes(actions)
  const last = strokes[strokes.length - 1]
  return {
    undo: actions.length > 0,
    count: strokes.length,
    drawing,
    page: currentPage(actions, preset.page),
    house: preset.mode === 'house' && last ? houseProgress(last.points) : null,
  }
}

function surfaceOf(
  cv: HTMLCanvasElement | null,
  size: { w: number; h: number },
): Surface | null {
  const c = cv?.getContext('2d')
  if (!c) return null
  const dpr = window.devicePixelRatio || 1
  return { c, view: viewFor(size.w, size.h), dpr }
}

/** Vorlesbarer Teil des Mondgesicht-Verses (ohne Satzzeichen). */
const spoken = (w: string) => w.replace(/[,–!]/g, '').trim()

export default function DrawTool({ game, color }: ToolProps) {
  const preset = DRAW_PRESETS[game.id] ?? {}
  const mode = preset.mode
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const full = Boolean(gameNavState(location.state).drawFull)

  const canvas = useRef<HTMLCanvasElement>(null)
  const overlay = useRef<HTMLCanvasElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const [col, setCol] = useState<string>(COLORS[1][1])
  const [size, setSize] = useState<number>(SIZES[1][1])
  const [erase, setErase] = useState(false)
  const [mirror, setMirror] = useState(false)
  const [initial] = useState(() => load(game.id))
  /** Alle Schritte – Grundlage für Neuzeichnen, Rückgängig und Speichern. */
  const actions = useRef<Action[]>(initial)
  /** Striche, die gerade gemalt werden, je Finger bzw. Stift. */
  const active = useRef(new Map<number, Stroke>())
  /** Pointer-IDs der Stifte, die gerade aufliegen. */
  const penIds = useRef(new Set<number>())
  const rect = useRef<DOMRect | null>(null)
  /** Angezeigte Grösse der Tafel (CSS-Pixel) */
  const box = useRef({ w: 0, h: 0 })
  const [snap, setSnap] = useState(() => snapshot(initial, preset, false))
  /** Höhe, die das Werkzeug im Dialog freihält, solange das Vollbild offen ist. */
  const [hold, setHold] = useState(0)

  const sync = () =>
    setSnap(snapshot(actions.current, preset, active.current.size > 0))

  const surface = (cv: HTMLCanvasElement | null) => surfaceOf(cv, box.current)

  const repaint = () => {
    const s = surface(canvas.current)
    if (s) redraw(s, actions.current)
  }

  /** Nach jeder abgeschlossenen Änderung: anzeigen und speichern. */
  const commit = () => {
    sync()
    save(game.id, actions.current)
  }

  // Grösse folgt der Anzeige (Dialog, Vollbild, Handy drehen); Zeichnung und
  // Vorlage werden in Papier-Koordinaten neu gemalt und passen immer zusammen.
  const page = snap.page
  useEffect(() => {
    const cv = canvas.current
    const ov = overlay.current
    if (!cv) return
    let shown = { w: -1, h: -1 }
    const onResize = () => {
      const r = cv.getBoundingClientRect()
      if (r.width === shown.w && r.height === shown.h) return
      shown = { w: r.width, h: r.height }
      box.current = shown
      const dpr = window.devicePixelRatio || 1
      fit(cv, r.width, r.height, dpr)
      if (ov) fit(ov, r.width, r.height, dpr)
      const s = surfaceOf(cv, shown)
      if (s) redraw(s, actions.current)
      const o = surfaceOf(ov, shown)
      if (o) drawOverlay(o, page, mirror)
    }
    onResize()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(onResize)
    ro.observe(cv)
    return () => ro.disconnect()
  }, [full, page, mirror])

  // Im Vollbild gehören Escape und Pfeiltasten der Tafel, nicht dem Dialog.
  useEffect(() => {
    if (!full) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        navigate(-1)
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [full, navigate])

  const openFull = () => {
    setHold(wrap.current?.offsetHeight ?? 0)
    navigate(
      { search: location.search },
      { state: { ...gameNavState(location.state), drawFull: true } },
    )
  }

  const down = (e: PointerEvent<HTMLCanvasElement>) => {
    const s = surface(canvas.current)
    if (!s || e.button > 0) return
    const strokes = active.current
    // Handballen: Solange ein Stift malt, zählen Finger nicht.
    if (e.pointerType === 'touch' && penIds.current.size) return
    // Ohne Absetzen: ein einziger Strich, danach ist das Bild fertig.
    if (mode === 'oneLine' && (strokes.size || snap.count)) return
    if (e.pointerType === 'pen') {
      penIds.current.add(e.pointerId)
      // Lag der Handballen schon vor dem Stift auf, seinen Strich verwerfen.
      const palms = [...strokes.entries()].filter(
        ([id]) => !penIds.current.has(id),
      )
      if (palms.length) {
        const drop = new Set(palms.map(([, st]) => st))
        actions.current = actions.current.filter(
          (a) => a.kind !== 'stroke' || !drop.has(a.stroke),
        )
        for (const [id] of palms) strokes.delete(id)
        redraw(s, actions.current)
      }
    }
    // Haus vom Nikolaus: Jeder neue Versuch beginnt auf einem frischen Blatt.
    if (mode === 'house' && !strokes.size && snap.count) {
      actions.current.push({ kind: 'clear', page: snap.page })
      redraw(s, actions.current)
    }
    if (strokes.size === 0)
      rect.current = e.currentTarget.getBoundingClientRect()
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Ohne aktiven Pointer (z. B. in Tests) geht es auch ohne.
    }
    const r = rect.current
    const st: Stroke = {
      color: col,
      size: Math.round(size / (s.view.scale || 1)),
      erase,
      points: [
        toPaper(s.view, e.clientX - (r?.left ?? 0), e.clientY - (r?.top ?? 0)),
      ],
    }
    if (mirror) st.mirror = true
    strokes.set(e.pointerId, st)
    actions.current.push({ kind: 'stroke', stroke: st })
    drawDot(s, st)
    sync()
  }

  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    const st = active.current.get(e.pointerId)
    const s = surface(canvas.current)
    if (!st || !s) return
    const r = rect.current
    // Punkte näher als ein halbes Pixel bringen nichts.
    const min = 0.5 / (s.view.scale || 1)
    const before = mode === 'house' ? houseProgress(st.points).lines : 0
    // Alle Zwischenpunkte seit dem letzten Bild, sonst werden schnelle Striche eckig.
    const ne = e.nativeEvent
    const list =
      typeof ne.getCoalescedEvents === 'function' ? ne.getCoalescedEvents() : []
    for (const p of list.length ? list : [ne]) {
      const pt = toPaper(
        s.view,
        p.clientX - (r?.left ?? 0),
        p.clientY - (r?.top ?? 0),
      )
      const last = st.points[st.points.length - 1]
      if (Math.abs(pt[0] - last[0]) < min && Math.abs(pt[1] - last[1]) < min)
        continue
      st.points.push(pt)
      drawSegment(s, st, segmentAt(st.points, st.points.length - 1))
    }
    if (mode === 'house') {
      const h = houseProgress(st.points)
      if (h.lines > before) tone(392 + h.lines * 55, 0.08)
      if (h.lines !== before || h.twice !== snap.house?.twice) sync()
    }
  }

  const up = (e: PointerEvent<HTMLCanvasElement>) => {
    const st = active.current.get(e.pointerId)
    active.current.delete(e.pointerId)
    penIds.current.delete(e.pointerId)
    const s = surface(canvas.current)
    if (!st || !s) return
    const tail = tailSegment(st.points)
    if (tail) drawSegment(s, st, tail)
    if (mode === 'oneLine' && st.points.length === 1) {
      // Nur angetippt: zählt nicht als Bild.
      actions.current = actions.current.filter(
        (a) => a.kind !== 'stroke' || a.stroke !== st,
      )
      redraw(s, actions.current)
    }
    if (mode === 'verse') {
      const n = visibleStrokes(actions.current).length
      if (n <= VERSE.length) speak(spoken(VERSE[n - 1]))
    }
    if (mode === 'house' && houseProgress(st.points).done) {
      tone(784, 0.12)
      tone(1047, 0.3, 'sine', 0.18, 0.14)
    }
    commit()
  }

  const undo = () => {
    if (!actions.current.length) return
    const last = actions.current.pop()
    // Ein Strich, der gerade noch gemalt wird, ist damit beendet.
    for (const [id, st] of active.current) {
      if (last?.kind === 'stroke' && last.stroke === st)
        active.current.delete(id)
    }
    repaint()
    commit()
  }

  /** Neues Blatt, mit Vorlage `next`; lässt sich rückgängig machen. */
  const newPage = (next: string | undefined) => {
    active.current.clear()
    actions.current.push({ kind: 'clear', page: next })
    repaint()
    commit()
  }

  const clear = () => {
    if (snap.count) newPage(snap.page)
  }

  const pick = (id: string | undefined) => {
    if (id !== snap.page || snap.count) newPage(id)
  }

  const share = async () => {
    const cv = canvas.current
    if (!cv) return
    const view = viewFor(box.current.w, box.current.h)
    const blob = await exportImage(cv, view, window.devicePixelRatio || 1, page)
    const r = blob
      ? await shareImage(blob, `${game.id}.png`, game.title)
      : 'failed'
    if (r === 'saved') toast('🖼️ Bild gespeichert')
    if (r === 'failed') toast('😕 Bild konnte nicht geteilt werden')
  }

  const body = (
    <div
      ref={full ? undefined : wrap}
      className={full ? d.full : undefined}
      style={{ '--c': color } as CSSProperties}
      role={full ? 'dialog' : undefined}
      aria-modal={full || undefined}
      aria-label={full ? `${game.title} im Vollbild` : undefined}
    >
      <Status mode={mode} info={snap} />
      <div className={d.board}>
        <canvas
          ref={canvas}
          data-testid="canvas"
          className={d.canvas}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        />
        <canvas ref={overlay} className={d.overlay} aria-hidden="true" />
        <div className={d.corner}>
          <button
            aria-label="Bild teilen"
            disabled={!snap.count}
            onClick={share}
          >
            <Icon name="share" />
          </button>
          <button
            aria-label={full ? 'Vollbild schliessen' : 'Vollbild'}
            onClick={full ? () => navigate(-1) : openFull}
          >
            <Icon name={full ? 'close' : 'expand'} />
          </button>
        </div>
      </div>
      <Dock
        col={col}
        onColor={(c) => {
          setCol(c)
          setErase(false)
        }}
        size={size}
        onSize={setSize}
        erase={erase}
        onErase={() => setErase((v) => !v)}
        canUndo={snap.undo}
        onUndo={undo}
        canClear={snap.count > 0}
        onClear={clear}
        pictures={
          preset.pictures
            ? {
                page: snap.page,
                onPick: pick,
                mirror,
                onMirror: () => setMirror((v) => !v),
              }
            : undefined
        }
      />
    </div>
  )

  if (!full) return body
  return (
    <>
      <div style={{ height: hold }} />
      {createPortal(body, document.body)}
    </>
  )
}
