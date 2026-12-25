import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { tone } from '../../lib/audio'
import { artUrl } from '../../lib/artUrl'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useRound, type Round } from '../play/useRound'
import z from './puzzle.module.css'
import {
  BACKDROPS,
  isSolved,
  neighbours,
  puzzleKey,
  puzzleSay,
  puzzleTask,
  slide,
  type PuzzleTask,
} from './tasks'

/** Ab so vielen Pixeln Bewegung ist ein Antippen ein Ziehen */
const DRAG_PX = 8
/** So lange nach dem Loslassen zählt ein Antippen nicht (ms) */
const QUIET_MS = 300

/** Bilder-Puzzle: Teile an ihren Platz legen oder schieben. */
export default function PuzzleTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 3,
    make: puzzleTask,
    taskKey: puzzleKey,
    // Ein Puzzle dauert länger: schneller eine Stufe höher, Fehlgriffe sind normal
    rules: { up: 2, down: 3 },
  })
  const task = round.task
  return (
    <PlayShell game={game} round={round} say={puzzleSay(task)}>
      <p className={p.question}>
        {task.kind === 'jigsaw'
          ? 'Lege die Teile an ihren Platz!'
          : 'Schiebe, bis das Bild stimmt!'}
      </p>
      {task.kind === 'jigsaw' ? (
        <Jigsaw key={round.tick} round={round} task={task} />
      ) : (
        <Slider key={round.tick} round={round} task={task} />
      )}
    </PlayShell>
  )
}

/** Das ganze Bild: Verlauf mit dem Emoji in der Mitte */
function Picture({ emoji, backdrop }: { emoji: string; backdrop: number }) {
  const [a, b] = BACKDROPS[backdrop]
  const src = artUrl(emoji)
  return (
    <div
      className={z.picture}
      style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
    >
      {src ? (
        <img src={src} alt="" draggable={false} />
      ) : (
        <span className={z.fallback}>{emoji}</span>
      )}
    </div>
  )
}

/** Ausschnitt des Bilds für den Platz `id` im Raster */
function Piece({
  id,
  cols,
  rows,
  emoji,
  backdrop,
}: {
  id: number
  cols: number
  rows: number
  emoji: string
  backdrop: number
}) {
  const style = {
    '--cols': cols,
    '--rows': rows,
    '--col': id % cols,
    '--row': Math.floor(id / cols),
  } as CSSProperties
  return (
    <span className={z.piece} style={style}>
      <span className={z.slice}>
        <Picture emoji={emoji} backdrop={backdrop} />
      </span>
    </span>
  )
}

interface Drag {
  id: number
  x: number
  y: number
  startX: number
  startY: number
  moved: boolean
}

function Jigsaw({
  round,
  task,
}: {
  round: Round<PuzzleTask>
  task: Extract<PuzzleTask, { kind: 'jigsaw' }>
}) {
  const [placed, setPlaced] = useState<readonly number[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [drag, setDrag] = useState<Drag | null>(null)
  const [shaking, setShaking] = useState<number | null>(null)
  // Das Antippen, das der Browser direkt nach einem Ziehen meldet, nicht zählen.
  // Nur kurz: liegt das Teil danach schon auf dem Feld, kommt gar keins.
  const quietUntil = useRef(0)
  const n = task.cols * task.rows
  const playing = round.phase === 'play'
  const ghost = round.help > 0 ? 'strong' : task.ghost
  const pieceProps = {
    cols: task.cols,
    rows: task.rows,
    emoji: task.picture,
    backdrop: task.backdrop,
  }

  const place = (id: number, slot: number) => {
    setSelected(null)
    if (placed.includes(slot)) return
    if (id === slot) {
      const now = [...placed, id]
      setPlaced(now)
      tone(600 + now.length * 50, 0.08)
      if (now.length === n) round.solve()
    } else {
      setShaking(id)
      round.miss('Dieses Teil gehört an einen anderen Platz.')
    }
  }

  const down = (e: PointerEvent, id: number) => {
    if (!playing) return
    try {
      // Hält den Finger beim Teil, auch wenn er darüber hinaus zieht
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Kein aktiver Zeiger (z. B. schon losgelassen): ziehen geht trotzdem
    }
    setDrag({
      id,
      x: e.clientX,
      y: e.clientY,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    })
  }

  const move = (e: PointerEvent) => {
    if (!drag) return
    const moved =
      drag.moved ||
      Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > DRAG_PX
    setDrag({ ...drag, x: e.clientX, y: e.clientY, moved })
  }

  const up = (e: PointerEvent) => {
    if (!drag) return
    setDrag(null)
    if (!drag.moved) return
    quietUntil.current = e.timeStamp + QUIET_MS
    const target = document
      .elementFromPoint(e.clientX, e.clientY)
      ?.closest<HTMLElement>('[data-slot]')
    if (target) place(drag.id, Number(target.dataset.slot))
  }

  return (
    <>
      <div
        className={`${z.board} ${z[ghost]}`}
        style={
          {
            gridTemplateColumns: `repeat(${task.cols}, 1fr)`,
            gridTemplateRows: `repeat(${task.rows}, 1fr)`,
            '--cols': task.cols,
            '--rows': task.rows,
          } as CSSProperties
        }
      >
        <div className={z.ghost} aria-hidden="true">
          <Picture emoji={task.picture} backdrop={task.backdrop} />
        </div>
        {Array.from({ length: n }, (_, slot) => (
          <button
            key={slot}
            data-slot={slot}
            className={`${z.slot} ${selected !== null ? z.ready : ''}`}
            aria-label={`Platz ${slot + 1}`}
            disabled={!playing || placed.includes(slot)}
            onClick={() => selected !== null && place(selected, slot)}
          >
            {placed.includes(slot) && <Piece id={slot} {...pieceProps} />}
          </button>
        ))}
      </div>
      <div className={z.tray}>
        {task.tray.map((id) =>
          placed.includes(id) ? null : (
            <button
              key={id}
              className={[
                z.trayPiece,
                selected === id ? z.selected : '',
                drag?.id === id && drag.moved ? z.lifted : '',
                shaking === id ? z.shake : '',
              ].join(' ')}
              aria-label={`Teil ${id + 1}`}
              aria-pressed={selected === id}
              disabled={!playing}
              onPointerDown={(e) => down(e, id)}
              onPointerMove={move}
              onPointerUp={up}
              onPointerCancel={() => setDrag(null)}
              onAnimationEnd={() => setShaking(null)}
              onClick={(e) => {
                if (e.timeStamp < quietUntil.current) return
                setSelected(selected === id ? null : id)
                tone(520, 0.05)
              }}
            >
              <Piece id={id} {...pieceProps} />
            </button>
          ),
        )}
      </div>
      {drag?.moved && (
        <div
          className={z.floating}
          style={
            {
              left: drag.x,
              top: drag.y,
              '--cols': task.cols,
              '--rows': task.rows,
            } as CSSProperties
          }
          aria-hidden="true"
        >
          <Piece id={drag.id} {...pieceProps} />
        </div>
      )}
    </>
  )
}

export function Slider({
  round,
  task,
}: {
  round: Round<PuzzleTask>
  task: Extract<PuzzleTask, { kind: 'slide' }>
}) {
  const [tiles, setTiles] = useState(task.tiles)
  const [moves, setMoves] = useState(0)
  const gapId = tiles.length - 1
  const solved = isSolved(tiles)
  const gapPos = tiles.indexOf(gapId)

  const push = (pos: number) => {
    if (round.phase !== 'play' || !neighbours(gapPos, task.size).includes(pos))
      return
    const next = slide(tiles, pos)
    setTiles(next)
    setMoves(moves + 1)
    tone(480, 0.05)
    // Wer viel länger braucht als nötig, bekommt das nächste Mal ein leichteres
    if (isSolved(next)) round.solve({ clean: moves + 1 <= task.scramble * 3 })
  }

  const pieceProps = {
    cols: task.size,
    rows: task.size,
    emoji: task.picture,
    backdrop: task.backdrop,
  }

  return (
    <>
      <div className={z.preview} aria-label="So soll es aussehen" role="img">
        <Picture emoji={task.picture} backdrop={task.backdrop} />
      </div>
      <div
        className={`${z.board} ${z.none}`}
        style={
          {
            gridTemplateColumns: `repeat(${task.size}, 1fr)`,
            gridTemplateRows: `repeat(${task.size}, 1fr)`,
            '--cols': task.size,
            '--rows': task.size,
          } as CSSProperties
        }
      >
        {tiles.map((id, pos) =>
          id === gapId && !solved ? (
            <span key={id} className={z.gap} />
          ) : (
            <button
              key={id}
              className={z.tile}
              aria-label={`Teil ${id + 1}`}
              disabled={round.phase !== 'play'}
              onClick={() => push(pos)}
            >
              <Piece id={id} {...pieceProps} />
              {round.help > 0 && <b className={z.number}>{id + 1}</b>}
            </button>
          ),
        )}
      </div>
      <p className={p.sub}>{moves} Züge</p>
    </>
  )
}
