import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import Art from '../../components/Art'
import { tone } from '../../lib/audio'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useRound, type Round } from '../play/useRound'
import m from './maze.module.css'
import {
  exits,
  linkId,
  mazeKey,
  mazeSay,
  mazeTask,
  neighbours,
  solution,
  type MazeTask,
} from './tasks'

/** Maus-Labyrinth: die Maus mit dem Finger zum Käse führen. */
export default function MazeTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 4,
    make: mazeTask,
    taskKey: mazeKey,
    // Sackgassen gehören dazu: erst nach drei eine Stufe leichter
    rules: { up: 2, down: 3 },
  })
  return (
    <PlayShell game={game} round={round} say={mazeSay(round.task)}>
      <p className={p.question}>Hilf der Maus zum Käse!</p>
      <p className={p.sub}>
        {round.task.key !== null
          ? 'Die Tür ist zu: Hol zuerst den Schlüssel 🔑.'
          : 'Fahr mit dem Finger den Weg entlang.'}
      </p>
      <Board key={round.tick} round={round} task={round.task} />
    </PlayShell>
  )
}

interface Walk {
  trail: number[]
  hasKey: boolean
  /** Sackgassen, für die es schon einen Hinweis gab */
  dead: number[]
}

function Board({ round, task }: { round: Round<MazeTask>; task: MazeTask }) {
  const { cols, rows } = task
  const [walk, setWalk] = useState<Walk>({
    trail: [task.start],
    hasKey: false,
    dead: [],
  })
  // Neuester Stand: der Finger meldet schneller, als React neu zeichnet
  const ref = useRef(walk)
  const board = useRef<HTMLDivElement>(null)
  const last = useRef<{ x: number; y: number } | null>(null)
  const playing = round.phase === 'play'
  const commit = (w: Walk) => {
    ref.current = w
    setWalk(w)
  }

  /** Der Finger ist auf diesem Feld angekommen */
  const enter = (cell: number) => {
    const w = ref.current
    if (round.phase !== 'play') return
    const { trail } = w
    const tail = trail[trail.length - 1]
    if (cell === tail) return
    // Zurück: der Weg wird kürzer
    if (trail.includes(cell)) {
      commit({ ...w, trail: trail.slice(0, trail.indexOf(cell) + 1) })
      return
    }
    // Nur zu Nachbarn ohne Mauer dazwischen
    if (!task.links.includes(linkId(tail, cell))) return
    if (cell === task.goal && task.key !== null && !w.hasKey) {
      tone(200, 0.12, 'square', 0.05)
      round.miss('Die Tür ist zu. Hol zuerst den Schlüssel!')
      return
    }
    const next: Walk = { ...w, trail: [...trail, cell] }
    tone(520 + Math.min(trail.length, 20) * 15, 0.04)
    if (cell === task.key && !w.hasKey) {
      next.hasKey = true
      tone(1100, 0.15, 'triangle')
    }
    if (cell === task.goal) {
      commit(next)
      round.solve()
      return
    }
    if (
      exits(task, cell).length === 1 &&
      cell !== task.key &&
      !w.dead.includes(cell)
    ) {
      next.dead = [...w.dead, cell]
      commit(next)
      round.miss('Sackgasse! Geh ein Stück zurück.')
      return
    }
    commit(next)
  }

  /** Feld unter dem Finger (oder `null` ausserhalb) */
  const cellAt = (x: number, y: number) => {
    const r = board.current?.getBoundingClientRect()
    if (!r || !r.width) return null
    const c = Math.floor(((x - r.left) / r.width) * cols)
    const rr = Math.floor(((y - r.top) / r.height) * rows)
    if (c < 0 || c >= cols || rr < 0 || rr >= rows) return null
    return rr * cols + c
  }

  /** Auch bei schnellen Bewegungen kein Feld überspringen */
  const follow = (x: number, y: number) => {
    const from = last.current ?? { x, y }
    const r = board.current?.getBoundingClientRect()
    const stepPx = r ? r.width / cols / 4 : 10
    const n = Math.max(
      1,
      Math.ceil(Math.hypot(x - from.x, y - from.y) / stepPx),
    )
    for (let i = 1; i <= n; i++) {
      const cell = cellAt(
        from.x + ((x - from.x) * i) / n,
        from.y + ((y - from.y) * i) / n,
      )
      if (cell !== null) enter(cell)
    }
    last.current = { x, y }
  }

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (!playing) return
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Kein aktiver Zeiger: Tippen geht trotzdem
    }
    last.current = { x: e.clientX, y: e.clientY }
    const cell = cellAt(e.clientX, e.clientY)
    if (cell !== null) enter(cell)
  }

  const { trail, hasKey } = walk
  const tail = trail[trail.length - 1]
  const help = round.help > 0 ? new Set(solution(task)) : null
  const center = (cell: number) =>
    `${((cell % cols) + 0.5) * (100 / cols)},${(Math.floor(cell / cols) + 0.5) * (100 / rows)}`

  return (
    <div
      ref={board}
      className={m.board}
      style={{ '--cols': cols, '--rows': rows } as CSSProperties}
      onPointerDown={down}
      onPointerMove={(e) => last.current && follow(e.clientX, e.clientY)}
      onPointerUp={() => (last.current = null)}
      onPointerCancel={() => (last.current = null)}
    >
      {task.open.map((open, cell) => {
        // Mauer, wo ein Nachbar ohne Durchgang ist (den Rand zeichnet der Rahmen)
        const wall = (d: number) =>
          neighbours(cell, cols, rows).includes(cell + d) &&
          !task.links.includes(linkId(cell, cell + d))
        return (
          <button
            key={cell}
            type="button"
            className={[
              m.cell,
              open ? '' : m.hedge,
              wall(-cols) ? m.wallUp : '',
              wall(1) ? m.wallRight : '',
              wall(cols) ? m.wallDown : '',
              wall(-1) ? m.wallLeft : '',
            ].join(' ')}
            aria-label={`Feld ${Math.floor(cell / cols) + 1}-${(cell % cols) + 1}${cell === task.goal ? ', Käse' : ''}${cell === task.key && !hasKey ? ', Schlüssel' : ''}`}
            disabled={!open || !playing}
            onClick={() => enter(cell)}
          >
            {help?.has(cell) && !trail.includes(cell) && (
              <i className={m.dot} />
            )}
            {cell === task.key && !hasKey && <Art emoji="🔑" size={36} />}
            {cell === task.goal && (
              <span className={m.goal}>
                <Art emoji="🧀" size={40} />
                {task.key !== null && !hasKey && (
                  <span className={m.door}>
                    <Art emoji="🚪" size={40} />
                  </span>
                )}
              </span>
            )}
          </button>
        )
      })}
      <svg
        className={m.trail}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polyline points={trail.map(center).join(' ')} />
      </svg>
      <span
        className={`${m.mouse} ${round.phase !== 'play' ? m.home : ''}`}
        style={{
          left: `${((tail % cols) / cols) * 100}%`,
          top: `${(Math.floor(tail / cols) / rows) * 100}%`,
        }}
        aria-hidden="true"
      >
        <Art emoji="🐭" size={44} />
      </span>
    </div>
  )
}
