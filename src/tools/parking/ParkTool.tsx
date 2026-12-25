import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import Art from '../../components/Art'
import { tone } from '../../lib/audio'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { DRAG_PX } from '../play/useDrag'
import { useRound, type Round } from '../play/useRound'
import z from './parking.module.css'
import {
  parkKey,
  parkSay,
  parkTask,
  range,
  solve,
  solved,
  type ParkTask,
} from './tasks'

/** Ausparken: Autos schieben, bis das rote hinausfahren kann. */
export default function ParkTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 4,
    make: parkTask,
    taskKey: parkKey,
    rules: { up: 2, down: 2 },
  })
  return (
    <PlayShell game={game} round={round} say={parkSay()}>
      <p className={p.question}>Hilf dem roten Auto hinaus!</p>
      <p className={p.sub}>
        Schiebe die Autos mit dem Finger oder tippe sie an.
      </p>
      <Board key={round.tick} round={round} task={round.task} />
    </PlayShell>
  )
}

const LOOKS = [
  { color: '#4fc3f7', emoji: '🚙' },
  { color: '#ffd54f', emoji: '🚕' },
  { color: '#81c784', emoji: '🚜' },
  { color: '#ba68c8', emoji: '🚓' },
  { color: '#ffb74d', emoji: '🚑' },
]
const TRUCKS = [
  { color: '#90a4ae', emoji: '🚚' },
  { color: '#f06292', emoji: '🚌' },
  { color: '#a1887f', emoji: '🚒' },
]

interface Held {
  car: number
  /** Finger beim Anfassen, entlang der Fahrtrichtung */
  from: number
  start: number
  lo: number
  hi: number
  /** Aktuelle Position, auch zwischen den Feldern */
  at: number
  moved: boolean
}

function Board({ round, task }: { round: Round<ParkTask>; task: ParkTask }) {
  const { size, cars } = task
  const [pos, setPos] = useState(task.start)
  const [moves, setMoves] = useState(0)
  const [held, setHeld] = useState<Held | null>(null)
  const heldRef = useRef<Held | null>(null)
  const board = useRef<HTMLDivElement>(null)
  const playing = round.phase === 'play'
  const out = round.phase !== 'play' && solved(task, pos)

  const hold = (h: Held | null) => {
    heldRef.current = h
    setHeld(h)
  }

  const moveTo = (car: number, to: number) => {
    if (to === pos[car]) return
    const next = pos.map((x, i) => (i === car ? to : x))
    setPos(next)
    setMoves(moves + 1)
    tone(car === 0 ? 660 : 440, 0.06)
    if (solved(task, next)) {
      tone(880, 0.2, 'triangle')
      // Viel mehr Züge als nötig: das nächste Mal nicht schwieriger
      round.solve({ clean: moves + 1 <= task.least + 2 })
    }
  }

  const cellPx = () =>
    (board.current?.getBoundingClientRect().width ?? 0) / size
  const along = (car: number, e: PointerEvent) =>
    cars[car].dir === 'h' ? e.clientX : e.clientY

  const down = (car: number, e: PointerEvent<HTMLButtonElement>) => {
    if (!playing) return
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Kein aktiver Zeiger: Antippen geht trotzdem
    }
    const [lo, hi] = range(cars, pos, size, car)
    hold({
      car,
      from: along(car, e),
      start: pos[car],
      lo,
      hi,
      at: pos[car],
      moved: false,
    })
  }

  const move = (e: PointerEvent) => {
    const h = heldRef.current
    const px = cellPx()
    if (!h || !px) return
    const delta = along(h.car, e) - h.from
    const moved = h.moved || Math.abs(delta) > DRAG_PX
    const at = Math.max(h.lo, Math.min(h.hi, h.start + delta / px))
    hold({ ...h, at, moved })
  }

  const up = () => {
    const h = heldRef.current
    hold(null)
    if (!h) return
    if (h.moved) moveTo(h.car, Math.round(h.at))
    else tap(h.car)
  }

  /** Antippen: so weit wie möglich vorwärts, sonst zurück */
  const tap = (car: number) => {
    if (!playing) return
    const [lo, hi] = range(cars, pos, size, car)
    if (hi > pos[car]) moveTo(car, hi)
    else if (lo < pos[car]) moveTo(car, lo)
    else tone(180, 0.1, 'square', 0.05)
  }

  // Tipp: welches Auto als Nächstes fahren soll
  const next =
    round.help > 0 && playing ? solve(cars, pos, size)?.[0] : undefined
  const hint = next ? next.findIndex((x, i) => x !== pos[i]) : -1

  let truck = 0
  let car = 0
  const looks = cars.map((c, i) =>
    i === 0
      ? { color: '#e53935', emoji: '🚗' }
      : c.len === 3
        ? TRUCKS[truck++ % TRUCKS.length]
        : LOOKS[car++ % LOOKS.length],
  )

  return (
    <div className={z.wrap}>
      <div
        ref={board}
        className={z.board}
        style={{ '--size': size } as CSSProperties}
      >
        <i
          className={z.exit}
          style={{ top: `${(task.exitRow / size) * 100}%` }}
          aria-hidden="true"
        />
        <span
          className={z.arrow}
          style={{ top: `${((task.exitRow + 0.5) / size) * 100}%` }}
          aria-hidden="true"
        >
          ➜
        </span>
        {cars.map((c, i) => {
          const at = held?.car === i ? held.at : pos[i]
          const x = c.dir === 'h' ? at : c.lane
          const y = c.dir === 'h' ? c.lane : at
          return (
            <button
              key={i}
              className={[
                z.car,
                held?.car === i ? z.held : '',
                hint === i ? z.hint : '',
                i === 0 && out ? z.away : '',
              ].join(' ')}
              style={{
                left: `${(x / size) * 100}%`,
                top: `${(y / size) * 100}%`,
                width: `${((c.dir === 'h' ? c.len : 1) / size) * 100}%`,
                height: `${((c.dir === 'v' ? c.len : 1) / size) * 100}%`,
                background: looks[i].color,
              }}
              aria-label={
                i === 0
                  ? 'Rotes Auto'
                  : `${c.len === 3 ? 'Lastwagen' : 'Auto'} ${i}`
              }
              disabled={!playing}
              onPointerDown={(e) => down(i, e)}
              onPointerMove={move}
              onPointerUp={up}
              onPointerCancel={() => hold(null)}
              onClick={(e) => {
                // Tastatur und Tests: ein Klick ohne Finger zuvor
                if (e.detail === 0) tap(i)
              }}
            >
              <span className={c.dir === 'v' ? z.down : ''}>
                <Art emoji={looks[i].emoji} size={40} />
              </span>
            </button>
          )
        })}
      </div>
      <p className={p.sub}>
        {moves} {moves === 1 ? 'Zug' : 'Züge'}
      </p>
    </div>
  )
}
