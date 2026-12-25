import { useEffect, useState, type CSSProperties } from 'react'
import Art from '../../components/Art'
import { useTimers } from '../../hooks/useTimers'
import { speak, tone } from '../../lib/audio'
import t from '../tool.module.css'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useRound, type Round } from '../play/useRound'
import f from './fish.module.css'
import {
  fishSay,
  fishTask,
  fishKey,
  POND_COLS,
  POND_ROWS,
  SMALL_COLS,
  SMALL_ROWS,
  type FishTask,
} from './tasks'

const FISH = '🐟'
const NEW_FISH = '🐡'

/** Mengen-Fischen: zählen, vergleichen, Mengen erkennen und rechnen. */
export default function FishTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 6,
    make: fishTask,
    taskKey: fishKey,
  })
  const task = round.task
  const say = fishSay(task)
  return (
    <PlayShell game={game} round={round} say={say}>
      {task.kind === 'calc' ? (
        <>
          <p className={`${p.question} ${f.equation}`}>{equation(task)}</p>
          <p className={p.sub}>{say}</p>
        </>
      ) : (
        <p className={p.question}>{say}</p>
      )}
      <Board key={round.tick} round={round} task={task} />
    </PlayShell>
  )
}

function equation(task: Extract<FishTask, { kind: 'calc' }>): string {
  if (task.op === '+') return `${task.a} + ${task.b} = ?`
  if (task.op === '-') return `${task.a} − ${task.b} = ?`
  return `${task.a} + ? = 10`
}

interface BoardProps<T extends FishTask = FishTask> {
  round: Round<FishTask>
  task: T
}

function Board({ round, task }: BoardProps) {
  switch (task.kind) {
    case 'catch':
      return <CatchBoard round={round} task={task} />
    case 'compare':
      return <CompareBoard round={round} task={task} />
    case 'flash':
      return <FlashBoard round={round} task={task} />
    case 'calc':
      return <CalcBoard round={round} task={task} />
  }
}

/** Position eines Fisches im Teich-Raster, leicht versetzt, damit es natürlich wirkt. */
function place(cell: number, cols: number, rows: number): CSSProperties {
  const col = cell % cols
  const row = Math.floor(cell / cols)
  const jx = ((cell * 37) % 11) - 5
  const jy = ((cell * 53) % 11) - 5
  // Innerhalb eines Rands von 30px, damit kein Fisch abgeschnitten wird
  const fx = (col + 0.5) / cols
  const fy = (row + 0.5) / rows
  return {
    left: `calc(30px + (100% - 60px) * ${fx.toFixed(3)} + ${jx}px)`,
    top: `calc(30px + (100% - 60px) * ${fy.toFixed(3)} + ${jy}px)`,
    animationDelay: `${(cell % 5) * -0.4}s`,
  }
}

function CatchBoard({
  round,
  task,
}: BoardProps<Extract<FishTask, { kind: 'catch' }>>) {
  const [caught, setCaught] = useState<readonly number[]>([])
  const playing = round.phase === 'play'
  const showCount = task.auto || round.help > 0

  const take = (cell: number) => {
    if (!playing || caught.includes(cell)) return
    const next = [...caught, cell]
    setCaught(next)
    tone(520 + next.length * 40, 0.08)
    if (task.auto) {
      speak(String(next.length))
      if (next.length === task.target) round.solve()
    }
  }

  const release = (cell: number) => {
    if (!playing || task.auto) return
    setCaught(caught.filter((c) => c !== cell))
    tone(330, 0.08)
  }

  const check = () => {
    if (caught.length === task.target) round.solve()
    else if (caught.length < task.target)
      round.miss('Da fehlen noch Fische. Zähl nochmal!')
    else round.miss('Das sind zu viele. Tippe einen Fisch im Eimer an!')
  }

  return (
    <>
      <div className={f.pond} style={{ height: POND_ROWS * 64 }}>
        {task.spots
          .filter((cell) => !caught.includes(cell))
          .map((cell) => (
            <button
              key={cell}
              className={`${f.fish} ${cell % 2 ? f.flip : ''}`}
              style={place(cell, POND_COLS, POND_ROWS)}
              aria-label="Fisch fangen"
              onClick={() => take(cell)}
            >
              <Art emoji={FISH} size={44} />
            </button>
          ))}
      </div>
      <div className={f.bucket} aria-label="Eimer">
        <span className={f.bucketIcon} aria-hidden="true">
          🪣
        </span>
        <div className={f.caught}>
          {caught.map((cell) => (
            <button
              key={cell}
              className={f.small}
              aria-label="Fisch zurück in den Teich"
              disabled={task.auto}
              onClick={() => release(cell)}
            >
              <Art emoji={FISH} size={30} />
            </button>
          ))}
        </div>
        {showCount && (
          <span className={f.count} aria-label={`${caught.length} gefangen`}>
            {caught.length}
          </span>
        )}
      </div>
      {!task.auto && (
        <div className={t.btns}>
          <button
            className={t.btn}
            disabled={!playing || caught.length === 0}
            onClick={check}
          >
            ✅ Fertig
          </button>
        </div>
      )}
    </>
  )
}

function CompareBoard({
  round,
  task,
}: BoardProps<Extract<FishTask, { kind: 'compare' }>>) {
  const more = task.left.length > task.right.length ? 'left' : 'right'
  const pondOf = (side: 'left' | 'right', cells: number[]) => (
    <button
      className={`${f.pond} ${f.half}`}
      style={{ height: SMALL_ROWS * 52 }}
      aria-label={side === 'left' ? 'Linker Teich' : 'Rechter Teich'}
      disabled={round.phase !== 'play'}
      onClick={() =>
        side === more ? round.solve() : round.miss('Schau nochmal genau!')
      }
    >
      {cells.map((cell) => (
        <span
          key={cell}
          className={`${f.fish} ${cell % 2 ? f.flip : ''}`}
          style={place(cell, SMALL_COLS, SMALL_ROWS)}
        >
          <Art emoji={FISH} size={36} />
        </span>
      ))}
      {round.help > 0 && <span className={f.badge}>{cells.length}</span>}
    </button>
  )
  return (
    <div className={f.pair}>
      {pondOf('left', task.left)}
      {pondOf('right', task.right)}
    </div>
  )
}

/** Fische in Fünferreihen: so lässt sich die Menge auf einen Blick erfassen. */
function Rows({
  count,
  size,
  faded = 0,
  emoji = FISH,
}: {
  count: number
  size: number
  faded?: number
  emoji?: string
}) {
  return (
    <div className={f.rows}>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className={i >= count - faded ? f.gone : ''}>
          <Art emoji={emoji} size={size} />
        </span>
      ))}
    </div>
  )
}

function FlashBoard({
  round,
  task,
}: BoardProps<Extract<FishTask, { kind: 'flash' }>>) {
  const timers = useTimers()
  const [peeks, setPeeks] = useState(0)
  // Jedes Zeigen (Start, „Nochmal schauen“, Tipp) hat eine Nummer; sichtbar,
  // bis der Timer für genau diese Nummer abgelaufen ist.
  const token = peeks + round.help
  const [hiddenToken, setHiddenToken] = useState(-1)
  const visible = hiddenToken !== token
  const [wrong, setWrong] = useState<readonly number[]>([])

  useEffect(() => {
    const id = timers.later(
      () => setHiddenToken(token),
      task.showMs * (round.help > 0 ? 1.6 : 1),
    )
    return () => timers.clear(id)
  }, [token, task.showMs, round.help, timers])

  return (
    <>
      <div className={`${f.pond} ${f.flash}`}>
        {visible ? (
          <Rows count={task.count} size={40} />
        ) : (
          <Art emoji="🌊" size={72} />
        )}
      </div>
      <div className={p.options}>
        {task.options.map((n) => (
          <button
            key={n}
            className={`${t.btn} ${t.alt} ${p.option}`}
            disabled={visible || wrong.includes(n) || round.phase !== 'play'}
            onClick={() => {
              if (n === task.count) round.solve()
              else {
                setWrong([...wrong, n])
                round.miss()
              }
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <div className={t.btns}>
        <button
          className={`${t.btn} ${t.sm} ${t.alt}`}
          disabled={visible || round.phase !== 'play'}
          onClick={() => setPeeks(peeks + 1)}
        >
          👀 Nochmal schauen
        </button>
      </div>
    </>
  )
}

function CalcBoard({
  round,
  task,
}: BoardProps<Extract<FishTask, { kind: 'calc' }>>) {
  const [wrong, setWrong] = useState<readonly number[]>([])
  const show = task.visual || round.help > 0
  return (
    <>
      {show && (
        <div className={`${f.pond} ${f.calc}`}>
          {task.op === '+' && (
            <>
              <Rows count={task.a} size={30} />
              <span className={f.op}>+</span>
              <Rows count={task.b} size={30} emoji={NEW_FISH} />
            </>
          )}
          {task.op === '-' && <Rows count={task.a} size={30} faded={task.b} />}
          {task.op === 'ten' && (
            <div
              className={f.ten}
              aria-label={`${task.a} von 10 Plätzen besetzt`}
            >
              {Array.from({ length: 10 }, (_, i) => (
                <span key={i} className={i < task.a ? '' : f.empty}>
                  {i < task.a && <Art emoji={FISH} size={26} />}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
      <div className={p.options}>
        {task.options.map((n) => (
          <button
            key={n}
            className={`${t.btn} ${t.alt} ${p.option}`}
            disabled={wrong.includes(n) || round.phase !== 'play'}
            onClick={() => {
              if (n === task.answer) round.solve()
              else {
                setWrong([...wrong, n])
                round.miss()
              }
            }}
          >
            {n}
          </button>
        ))}
      </div>
    </>
  )
}
