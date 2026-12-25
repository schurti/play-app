import { useState, type CSSProperties } from 'react'
import Art from '../../components/Art'
import { useTimers } from '../../hooks/useTimers'
import { tone } from '../../lib/audio'
import t from '../tool.module.css'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useRound, type Round } from '../play/useRound'
import {
  ARROWS,
  DIR_NAMES,
  MAX_PROGRAM,
  MAX_TIMES,
  robotSay,
  robotTask,
  run,
  step,
  type Cmd,
  type Dir,
  type RobotTask,
} from './level'
import r from './robot.module.css'

/** Tempo des Roboters beim Ausführen (ms pro Feld). */
export const STEP_MS = 380
/** So lange bleibt der Roboter nach einem Fehler stehen, bevor er zurückfährt (ms). */
export const RESET_MS = 1100

/** Roboter-Weg: erste Schritte im Programmieren mit Pfeilen. */
export default function RobotTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 5,
    make: robotTask,
  })
  const say = robotSay(round.task)
  return (
    <PlayShell game={game} round={round} say={say}>
      <p className={p.question}>{say}</p>
      <Board key={round.tick} round={round} task={round.task} />
    </PlayShell>
  )
}

const ORDER: readonly Dir[] = ['up', 'left', 'right', 'down']

function Board({ round, task }: { round: Round<RobotTask>; task: RobotTask }) {
  const timers = useTimers()
  const [pos, setPos] = useState(task.start)
  const [program, setProgram] = useState<readonly Cmd[]>([])
  const [running, setRunning] = useState(false)
  const [active, setActive] = useState(-1)
  const [bump, setBump] = useState(0)
  const playing = round.phase === 'play' && !running
  const max = task.limit ?? MAX_PROGRAM

  const ouch = (edge: boolean) => {
    setBump((b) => b + 1)
    tone(180, 0.15, 'square', 0.06)
    round.miss(
      edge ? 'Autsch! Da ist der Rand.' : 'Autsch! Da steht etwas im Weg.',
    )
  }

  const press = (dir: Dir) => {
    if (!playing) return
    if (task.mode === 'live') {
      const next = step(task.size, pos, dir)
      if (next === null || task.blocks.includes(next)) {
        ouch(next === null)
        return
      }
      setPos(next)
      tone(500, 0.06)
      if (next === task.goal) round.solve()
      return
    }
    if (program.length >= max) return
    tone(600, 0.05)
    setProgram([...program, { dir, times: 1 }])
  }

  const repeat = (times: number) => {
    if (!playing || !program.length) return
    tone(700, 0.05)
    setProgram([
      ...program.slice(0, -1),
      { ...program[program.length - 1], times },
    ])
  }

  const start = () => {
    if (!playing || !program.length) return
    const res = run(task, program)
    setRunning(true)
    res.trail.forEach((cell, i) => {
      timers.later(
        () => {
          setPos(cell)
          setActive(res.cmdAt[i])
          tone(440 + i * 30, 0.05)
        },
        (i + 1) * STEP_MS,
      )
    })
    const end = (res.trail.length + 1) * STEP_MS
    timers.later(() => {
      if (res.result === 'goal') {
        round.solve()
        return
      }
      if (res.result === 'bump') ouch(res.edge)
      else round.miss('Der Roboter ist noch nicht beim Stern.')
      timers.later(() => {
        setPos(task.start)
        setActive(-1)
        setRunning(false)
      }, RESET_MS)
    }, end)
  }

  const showPath = round.help > 0
  const pathSet = new Set(task.path.slice(1, -1))
  const last = program[program.length - 1]

  return (
    <>
      <div
        className={r.board}
        style={{ '--n': task.size } as CSSProperties}
        role="img"
        aria-label={`Spielfeld ${task.size} mal ${task.size}`}
      >
        {Array.from({ length: task.size * task.size }, (_, cell) => (
          <span key={cell} className={r.cell}>
            {task.blocks.includes(cell) && <Art emoji="🪨" size={40} />}
            {cell === task.goal && <Art emoji="⭐" size={40} />}
            {showPath && pathSet.has(cell) && <i className={r.dot} />}
          </span>
        ))}
        <span
          key={bump}
          className={`${r.robot} ${bump ? r.bump : ''}`}
          style={{
            left: `${((pos % task.size) / task.size) * 100}%`,
            top: `${(Math.floor(pos / task.size) / task.size) * 100}%`,
          }}
        >
          <Art emoji="🤖" size={44} />
        </span>
      </div>

      {task.mode === 'plan' && (
        <div className={r.program} aria-label="Programm">
          {program.length === 0 ? (
            <span className={r.empty}>Tippe Pfeile an …</span>
          ) : (
            program.map((c, i) => (
              <span key={i} className={`${r.chip} ${i === active ? r.on : ''}`}>
                {ARROWS[c.dir]}
                {c.times > 1 && <small>×{c.times}</small>}
              </span>
            ))
          )}
          {task.limit && (
            <span className={r.limit}>
              {program.length}/{task.limit}
            </span>
          )}
        </div>
      )}

      <div className={r.controls}>
        <div className={r.pad}>
          {ORDER.map((dir) => (
            <button
              key={dir}
              className={`${t.btn} ${r.arrow} ${r[dir]}`}
              aria-label={DIR_NAMES[dir]}
              disabled={
                !playing || (task.mode === 'plan' && program.length >= max)
              }
              onClick={() => press(dir)}
            >
              {ARROWS[dir]}
            </button>
          ))}
        </div>
        {task.mode === 'plan' && (
          <div className={r.side}>
            {task.repeat && (
              <div className={r.times}>
                {Array.from({ length: MAX_TIMES - 1 }, (_, i) => i + 2).map(
                  (n) => (
                    <button
                      key={n}
                      className={`${t.btn} ${t.sm} ${t.alt}`}
                      aria-pressed={last?.times === n}
                      disabled={!playing || !last}
                      onClick={() => repeat(last?.times === n ? 1 : n)}
                    >
                      ×{n}
                    </button>
                  ),
                )}
              </div>
            )}
            <button
              className={`${t.btn} ${t.sm} ${t.alt}`}
              aria-label="Letzten Befehl löschen"
              disabled={!playing || !program.length}
              onClick={() => {
                tone(330, 0.05)
                setProgram(program.slice(0, -1))
              }}
            >
              ⌫
            </button>
            <button
              className={t.btn}
              disabled={!playing || !program.length}
              onClick={start}
            >
              ▶ Start
            </button>
          </div>
        )}
      </div>
    </>
  )
}
