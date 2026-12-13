import { useEffect, useRef, useState, type PointerEvent } from 'react'
import {
  hasDrawing,
  segmentAt,
  strokeSegments,
  tailSegment,
  visibleStrokes,
  type Action,
  type Point,
  type Segment,
  type Stroke,
} from '../../lib/draw'
import t from '../tool.module.css'
import d from './draw.module.css'

const COLORS = [
  ['Schwarz', '#2b2a33'],
  ['Rot', '#e53935'],
  ['Orange', '#fb8c00'],
  ['Gelb', '#fdd835'],
  ['Grün', '#43a047'],
  ['Blau', '#1e88e5'],
  ['Violett', '#8e24aa'],
  ['Rosa', '#f48fb1'],
  ['Braun', '#795548'],
  ['Weiss', '#ffffff'],
] as const

/** Name, Strichdicke und angezeigte Punktgrösse (px). */
const SIZES = [
  ['dünn', 4, 7],
  ['mittel', 10, 13],
  ['dick', 22, 22],
] as const

/** Stil eines Strichs setzen; der Radiergummi stanzt Löcher (die Tafel darunter ist weiss). */
function apply(c: CanvasRenderingContext2D, s: Stroke) {
  c.globalCompositeOperation = s.erase ? 'destination-out' : 'source-over'
  c.strokeStyle = s.color
  c.fillStyle = s.color
  c.lineWidth = s.size
}

function dot(c: CanvasRenderingContext2D, s: Stroke) {
  apply(c, s)
  const [x, y] = s.points[0]
  c.beginPath()
  c.arc(x, y, s.size / 2, 0, Math.PI * 2)
  c.fill()
}

function segment(c: CanvasRenderingContext2D, s: Stroke, g: Segment) {
  apply(c, s)
  c.beginPath()
  c.moveTo(g.from[0], g.from[1])
  if (g.ctrl) c.quadraticCurveTo(g.ctrl[0], g.ctrl[1], g.to[0], g.to[1])
  else c.lineTo(g.to[0], g.to[1])
  c.stroke()
}

/** Ganze Zeichnung neu aus den gespeicherten Strichen malen. */
function redraw(cv: HTMLCanvasElement, actions: readonly Action[]) {
  const c = cv.getContext('2d')
  if (!c) return
  c.save()
  c.setTransform(1, 0, 0, 1, 0, 0)
  c.clearRect(0, 0, cv.width, cv.height)
  c.restore()
  for (const s of visibleStrokes(actions)) {
    dot(c, s)
    for (const g of strokeSegments(s.points)) segment(c, s, g)
  }
  c.globalCompositeOperation = 'source-over'
}

/** Pixel der Zeichenfläche auf ihre angezeigte Grösse und die Pixeldichte einrichten. */
function fit(cv: HTMLCanvasElement, w: number, h: number) {
  const c = cv.getContext('2d')
  if (!c) return
  const dpr = window.devicePixelRatio || 1
  cv.width = Math.round(w * dpr)
  cv.height = Math.round(h * dpr)
  c.setTransform(dpr, 0, 0, dpr, 0, 0)
  c.lineCap = 'round'
  c.lineJoin = 'round'
}

export default function DrawTool() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [col, setCol] = useState<string>(COLORS[1][1])
  const [size, setSize] = useState<number>(SIZES[1][1])
  const [erase, setErase] = useState(false)
  /** Alle Schritte seit dem Öffnen – Grundlage für Neuzeichnen und Rückgängig. */
  const actions = useRef<Action[]>([])
  /** Striche, die gerade gemalt werden, je Finger bzw. Stift. */
  const active = useRef(new Map<number, Stroke>())
  /** Pointer-IDs der Stifte, die gerade aufliegen. */
  const penIds = useRef(new Set<number>())
  const rect = useRef<DOMRect | null>(null)
  const [state, setState] = useState({ undo: false, drawn: false })

  const sync = () =>
    setState({
      undo: actions.current.length > 0,
      drawn: hasDrawing(actions.current),
    })

  // Grösse folgt der Anzeige (z. B. Handy drehen); die Zeichnung wird aus
  // den Strichen neu gemalt und geht deshalb nie verloren.
  useEffect(() => {
    const cv = canvas.current
    if (!cv) return
    let shown = { w: -1, h: -1 }
    const onResize = () => {
      const r = cv.getBoundingClientRect()
      if (r.width === shown.w && r.height === shown.h) return
      shown = { w: r.width, h: r.height }
      fit(cv, r.width, r.height)
      redraw(cv, actions.current)
    }
    onResize()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(onResize)
    ro.observe(cv)
    return () => ro.disconnect()
  }, [])

  const ctx = () => canvas.current?.getContext('2d') ?? null

  const at = (x: number, y: number): Point => {
    const r = rect.current
    return r ? [x - r.left, y - r.top] : [x, y]
  }

  const down = (e: PointerEvent<HTMLCanvasElement>) => {
    const c = ctx()
    if (!c || e.button > 0) return
    const strokes = active.current
    // Handballen: Solange ein Stift malt, zählen Finger nicht.
    if (e.pointerType === 'touch' && penIds.current.size) return
    if (e.pointerType === 'pen') {
      penIds.current.add(e.pointerId)
      // Lag der Handballen schon vor dem Stift auf, seinen Strich verwerfen.
      const palms = [...strokes.entries()].filter(
        ([id]) => !penIds.current.has(id),
      )
      if (palms.length) {
        const drop = new Set(palms.map(([, s]) => s))
        actions.current = actions.current.filter(
          (a) => a.kind !== 'stroke' || !drop.has(a.stroke),
        )
        for (const [id] of palms) strokes.delete(id)
        if (canvas.current) redraw(canvas.current, actions.current)
      }
    }
    if (strokes.size === 0)
      rect.current = e.currentTarget.getBoundingClientRect()
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Ohne aktiven Pointer (z. B. in Tests) geht es auch ohne.
    }
    const s: Stroke = {
      color: col,
      size,
      erase,
      points: [at(e.clientX, e.clientY)],
    }
    strokes.set(e.pointerId, s)
    actions.current.push({ kind: 'stroke', stroke: s })
    dot(c, s)
    sync()
  }

  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    const s = active.current.get(e.pointerId)
    const c = ctx()
    if (!s || !c) return
    // Alle Zwischenpunkte seit dem letzten Bild, sonst werden schnelle Striche eckig.
    const ne = e.nativeEvent
    const list =
      typeof ne.getCoalescedEvents === 'function' ? ne.getCoalescedEvents() : []
    for (const p of list.length ? list : [ne]) {
      const pt = at(p.clientX, p.clientY)
      const last = s.points[s.points.length - 1]
      if (Math.abs(pt[0] - last[0]) < 0.5 && Math.abs(pt[1] - last[1]) < 0.5)
        continue
      s.points.push(pt)
      segment(c, s, segmentAt(s.points, s.points.length - 1))
    }
    c.globalCompositeOperation = 'source-over'
  }

  const up = (e: PointerEvent<HTMLCanvasElement>) => {
    const s = active.current.get(e.pointerId)
    active.current.delete(e.pointerId)
    penIds.current.delete(e.pointerId)
    const c = ctx()
    if (!s || !c) return
    const tail = tailSegment(s.points)
    if (tail) segment(c, s, tail)
    c.globalCompositeOperation = 'source-over'
  }

  const undo = () => {
    if (!actions.current.length) return
    const last = actions.current.pop()
    // Ein Strich, der gerade noch gemalt wird, ist damit beendet.
    for (const [id, s] of active.current) {
      if (last?.kind === 'stroke' && last.stroke === s)
        active.current.delete(id)
    }
    if (canvas.current) redraw(canvas.current, actions.current)
    sync()
  }

  // „Neu“ ist ein eigener Schritt und lässt sich darum rückgängig machen.
  const clear = () => {
    if (!hasDrawing(actions.current)) return
    active.current.clear()
    actions.current.push({ kind: 'clear' })
    if (canvas.current) redraw(canvas.current, actions.current)
    sync()
  }

  return (
    <>
      <canvas
        ref={canvas}
        data-testid="canvas"
        className={d.canvas}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      />
      <div className={d.pal} role="group" aria-label="Farben">
        {COLORS.map(([name, c]) => (
          <button
            key={c}
            style={{ background: c }}
            aria-label={name}
            aria-pressed={!erase && c === col}
            onClick={() => {
              setCol(c)
              setErase(false)
            }}
          />
        ))}
      </div>
      <div className={d.bar}>
        <div className={d.group} role="group" aria-label="Stiftdicke">
          {SIZES.map(([label, s, px]) => (
            <button
              key={s}
              className={`${t.btn} ${t.alt} ${d.ico}`}
              aria-label={label}
              aria-pressed={s === size}
              onClick={() => setSize(s)}
            >
              <i
                className={d.dot}
                style={{
                  width: px,
                  height: px,
                  background: erase ? 'var(--muted)' : col,
                }}
              />
            </button>
          ))}
        </div>
        <div className={d.group}>
          <button
            className={`${t.btn} ${t.alt} ${d.ico}`}
            aria-label="Radiergummi"
            aria-pressed={erase}
            onClick={() => setErase((v) => !v)}
          >
            🧽
          </button>
          <button
            className={`${t.btn} ${t.alt} ${d.ico}`}
            aria-label="Rückgängig"
            disabled={!state.undo}
            onClick={undo}
          >
            ↩️
          </button>
          <button
            className={`${t.btn} ${t.alt} ${d.ico}`}
            aria-label="Neu"
            disabled={!state.drawn}
            onClick={clear}
          >
            🗑️
          </button>
        </div>
      </div>
    </>
  )
}
