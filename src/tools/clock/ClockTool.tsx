import { useState } from 'react'
import Art from '../../components/Art'
import { tone } from '../../lib/audio'
import t from '../tool.module.css'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useRound, type Round } from '../play/useRound'
import c from './clock.module.css'
import {
  clockKey,
  clockQuestion,
  clockSay,
  clockTask,
  DAY,
  DAY_TIMES,
  fromMinutes,
  handHint,
  minutes,
  sameTime,
  timeLabel,
  type ClockTask,
} from './tasks'

/** Tages-Uhr: Tageszeiten, Tagesablauf und die Uhr lesen. */
export default function ClockTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 6,
    make: clockTask,
    taskKey: clockKey,
  })
  const task = round.task
  return (
    <PlayShell game={game} round={round} say={clockSay(task)}>
      <p className={p.question}>{clockQuestion(task)}</p>
      <Board key={round.tick} round={round} task={task} />
    </PlayShell>
  )
}

interface BoardProps<K extends ClockTask['kind']> {
  round: Round<ClockTask>
  task: Extract<ClockTask, { kind: K }>
}

function Board({ round, task }: { round: Round<ClockTask>; task: ClockTask }) {
  switch (task.kind) {
    case 'when':
      return <WhenBoard round={round} task={task} />
    case 'order':
      return <OrderBoard round={round} task={task} />
    case 'read':
      return <ReadBoard round={round} task={task} />
    case 'set':
      return <SetBoard round={round} task={task} />
  }
}

const rad = (deg: number) => (deg * Math.PI) / 180

/**
 * Zifferblatt. `mins`: Minuten seit 12 Uhr, darf über 720 hinaus oder unter 0
 * gehen, damit die Zeiger beim Stellen nicht rückwärts herumspringen.
 */
export function Face({ mins }: { mins: number }) {
  return (
    <svg viewBox="0 0 200 200" className={c.face} role="img" aria-label="Uhr">
      <circle cx="100" cy="100" r="94" className={c.rim} />
      {Array.from({ length: 60 }, (_, i) => {
        const a = rad(i * 6)
        const r1 = i % 5 === 0 ? 82 : 87
        return (
          <line
            key={i}
            x1={100 + r1 * Math.sin(a)}
            y1={100 - r1 * Math.cos(a)}
            x2={100 + 90 * Math.sin(a)}
            y2={100 - 90 * Math.cos(a)}
            className={i % 5 === 0 ? c.tickBig : c.tick}
          />
        )
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const n = i + 1
        const a = rad(n * 30)
        return (
          <text
            key={n}
            x={100 + 66 * Math.sin(a)}
            y={100 - 66 * Math.cos(a) + 7}
            className={c.num}
          >
            {n}
          </text>
        )
      })}
      <line
        x1="100"
        y1="100"
        x2="100"
        y2="62"
        className={c.hour}
        style={{ transform: `rotate(${mins / 2}deg)` }}
      />
      <line
        x1="100"
        y1="100"
        x2="100"
        y2="45"
        className={c.minute}
        style={{ transform: `rotate(${mins * 6}deg)` }}
      />
      <circle cx="100" cy="100" r="7" className={c.pin} />
    </svg>
  )
}

function WhenBoard({ round, task }: BoardProps<'when'>) {
  const [wrong, setWrong] = useState<readonly string[]>([])
  const [picked, setPicked] = useState<string | null>(null)
  return (
    <>
      <div className={c.moment}>
        <Art emoji={task.moment.emoji} size={96} />
        <span>{task.moment.name}</span>
      </div>
      <div
        className={c.choices}
        style={{ gridTemplateColumns: `repeat(${task.options.length}, 1fr)` }}
      >
        {task.options.map((o) => (
          <button
            key={o}
            className={`${c.choice} ${picked === o ? c.right : ''}`}
            aria-label={DAY_TIMES[o].label}
            disabled={wrong.includes(o) || round.phase !== 'play'}
            onClick={() => {
              if (o === task.moment.time) {
                setPicked(o)
                round.solve()
              } else {
                setWrong([...wrong, o])
                round.miss()
              }
            }}
          >
            <Art emoji={DAY_TIMES[o].emoji} size={56} />
            <span>{DAY_TIMES[o].label}</span>
          </button>
        ))}
      </div>
    </>
  )
}

function OrderBoard({ round, task }: BoardProps<'order'>) {
  const [placed, setPlaced] = useState<readonly number[]>([])
  const [shaking, setShaking] = useState<number | null>(null)
  const next = task.cards[placed.length]

  const take = (card: number) => {
    if (card === next) {
      const now = [...placed, card]
      setPlaced(now)
      tone(600 + now.length * 80, 0.08)
      if (now.length === task.cards.length) round.solve()
    } else {
      setShaking(card)
      round.miss(
        placed.length === 0
          ? 'Was machst du noch früher am Tag?'
          : 'Was kommt davor?',
      )
    }
  }

  return (
    <>
      <ol className={c.slots} aria-label="Tagesablauf">
        {task.cards.map((card, i) => (
          <li key={card} className={placed[i] !== undefined ? c.filled : ''}>
            {placed[i] !== undefined ? (
              <Art emoji={DAY[placed[i]].emoji} size={40} />
            ) : (
              <span className={c.slotNo}>{i + 1}</span>
            )}
          </li>
        ))}
      </ol>
      <div className={c.cards}>
        {task.shown.map((card) => (
          <button
            key={card}
            className={[
              c.card,
              placed.includes(card) ? c.used : '',
              shaking === card ? c.shake : '',
              round.help > 0 && card === next ? c.hint : '',
            ].join(' ')}
            aria-label={DAY[card].name}
            disabled={placed.includes(card) || round.phase !== 'play'}
            onAnimationEnd={() => setShaking(null)}
            onClick={() => take(card)}
          >
            <Art emoji={DAY[card].emoji} size={52} />
            <span>{DAY[card].name}</span>
          </button>
        ))}
      </div>
    </>
  )
}

function ReadBoard({ round, task }: BoardProps<'read'>) {
  const [wrong, setWrong] = useState<readonly number[]>([])
  return (
    <>
      <Face mins={minutes(task.time)} />
      {round.help > 0 && <p className={p.sub}>{handHint(task.time)}</p>}
      <div className={c.answers}>
        {task.options.map((o) => {
          const key = minutes(o)
          return (
            <button
              key={key}
              className={`${t.btn} ${t.alt} ${c.answer}`}
              disabled={wrong.includes(key) || round.phase !== 'play'}
              onClick={() => {
                if (sameTime(o, task.time)) round.solve()
                else {
                  setWrong([...wrong, key])
                  round.miss()
                }
              }}
            >
              {timeLabel(o)}
            </button>
          )
        })}
      </div>
    </>
  )
}

export function SetBoard({ round, task }: BoardProps<'set'>) {
  const [mins, setMins] = useState(minutes(task.start))
  const playing = round.phase === 'play'
  const move = (d: number) => {
    setMins(mins + d)
    tone(d > 0 ? 720 : 520, 0.05)
  }
  return (
    <>
      <Face mins={mins} />
      {round.help > 0 && <p className={p.sub}>{handHint(task.time)}</p>}
      <div className={t.btns}>
        <button
          className={`${t.btn} ${t.alt}`}
          aria-label="Früher"
          disabled={!playing}
          onClick={() => move(-task.stepMin)}
        >
          ◀
        </button>
        <button
          className={`${t.btn} ${t.alt}`}
          aria-label="Später"
          disabled={!playing}
          onClick={() => move(task.stepMin)}
        >
          ▶
        </button>
        <button
          className={t.btn}
          disabled={!playing}
          onClick={() => {
            if (sameTime(fromMinutes(mins), task.time)) round.solve()
            else round.miss('Schau nochmal: Der kurze Zeiger zeigt die Stunde.')
          }}
        >
          ✅ Fertig
        </button>
      </div>
    </>
  )
}
