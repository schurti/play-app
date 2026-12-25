import { useState, type CSSProperties, type ReactNode } from 'react'
import Art from '../../components/Art'
import { speak, tone } from '../../lib/audio'
import t from '../tool.module.css'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useRound, type Round } from '../play/useRound'
import s from './scale.module.css'
import {
  BLOCK,
  compareText,
  scaleKey,
  scaleQuestion,
  scaleSay,
  scaleTask,
  type Fact,
  type ScaleTask,
  type Thing,
} from './tasks'

/** So weit kippt die Wippe höchstens (Grad) */
const MAX_TILT = 14
/** Auf der Wippe von 5 J. höchstens so viele Klötze rechts */
const MAX_BLOCKS = 12

/** Wippe: schwerer und leichter, Gleichgewicht und erste Gleichungen. */
export default function ScaleTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 6,
    make: scaleTask,
    taskKey: scaleKey,
  })
  const task = round.task
  return (
    <PlayShell
      game={game}
      round={round}
      say={scaleSay(task)}
      canHelp={task.kind !== 'pick'}
    >
      <p className={p.question}>{scaleQuestion(task)}</p>
      <Board key={round.tick} round={round} task={task} />
    </PlayShell>
  )
}

interface BoardProps<K extends ScaleTask['kind']> {
  round: Round<ScaleTask>
  task: Extract<ScaleTask, { kind: K }>
}

function Board({ round, task }: { round: Round<ScaleTask>; task: ScaleTask }) {
  switch (task.kind) {
    case 'pick':
      return <PickBoard round={round} task={task} />
    case 'balance':
      return <BalanceBoard round={round} task={task} />
    case 'equation':
      return <EquationBoard round={round} task={task} />
  }
}

/** Neigung: positiv = rechts unten */
function tiltOf(left: number, right: number): number {
  if (left === right) return 0
  return Math.max(-MAX_TILT, Math.min(MAX_TILT, (right - left) * 4)) || 0
}

export function Seesaw({
  tilt,
  left,
  right,
  small = false,
  label,
}: {
  tilt: number
  left: ReactNode
  right: ReactNode
  small?: boolean
  label?: string
}) {
  return (
    <div
      className={`${s.seesaw} ${small ? s.small : ''}`}
      style={{ '--tilt': `${tilt}deg` } as CSSProperties}
      role={label ? 'img' : undefined}
      aria-label={label}
    >
      <div className={s.beam}>
        <div className={s.pan}>{left}</div>
        <div className={s.pan}>{right}</div>
      </div>
      <div className={s.stand} />
    </div>
  )
}

function Block({ fixed = false }: { fixed?: boolean }) {
  return <span className={`${s.block} ${fixed ? s.fixed : ''}`} />
}

/** Dinge und Klötze einer Seite */
function Load({ items, size }: { items: string[]; size: number }) {
  return (
    <>
      {items.map((it, i) =>
        it === BLOCK ? (
          <Block key={i} />
        ) : (
          <Art key={i} emoji={it} size={size} />
        ),
      )}
    </>
  )
}

function PickBoard({ round, task }: BoardProps<'pick'>) {
  const [wrong, setWrong] = useState<Thing | null>(null)
  const [right, setRight] = useState(false)
  const heavy = task.left.weight > task.right.weight ? task.left : task.right
  const light = heavy === task.left ? task.right : task.left
  const answer = task.ask === 'heavy' ? heavy : light
  // Erst nach dem Antippen zeigt die Wippe, was schwerer ist
  const tilt = wrong || right ? (heavy === task.left ? -MAX_TILT : MAX_TILT) : 0

  const choose = (thing: Thing) => {
    if (thing === answer) {
      setRight(true)
      round.solve()
    } else {
      setWrong(thing)
      const text = compareText(heavy, light)
      speak(text)
      round.miss(text)
    }
  }

  const side = (thing: Thing) => (
    <button
      className={`${s.thing} ${right && thing === answer ? s.chosen : ''}`}
      aria-label={thing.name}
      disabled={thing === wrong || round.phase !== 'play'}
      onClick={() => choose(thing)}
    >
      <Art emoji={thing.emoji} size={72} />
    </button>
  )

  return <Seesaw tilt={tilt} left={side(task.left)} right={side(task.right)} />
}

function BalanceBoard({ round, task }: BoardProps<'balance'>) {
  const [added, setAdded] = useState(0)
  // Die Wippe wird festgehalten, bis das Kind sie loslässt
  const [released, setReleased] = useState(false)
  const right = task.fixed + added
  const playing = round.phase === 'play'

  const change = (d: number) => {
    setAdded((cur) => Math.max(0, Math.min(MAX_BLOCKS - task.fixed, cur + d)))
    setReleased(false)
    tone(d > 0 ? 620 : 440, 0.06)
  }

  const release = () => {
    setReleased(true)
    if (right === task.left) round.solve()
    else if (right < task.left)
      round.miss('Die linke Seite ist schwerer. Leg noch Klötze dazu!')
    else round.miss('Jetzt ist rechts zu schwer. Nimm Klötze weg!')
  }

  const showCount = round.help > 0
  return (
    <>
      <Seesaw
        tilt={released ? tiltOf(task.left, right) : 0}
        left={
          <>
            {Array.from({ length: task.left }, (_, i) => (
              <Block key={i} />
            ))}
            {showCount && <b className={s.count}>{task.left}</b>}
          </>
        }
        right={
          <>
            {Array.from({ length: task.fixed }, (_, i) => (
              <Block key={`f${i}`} fixed />
            ))}
            {Array.from({ length: added }, (_, i) => (
              <Block key={i} />
            ))}
            {showCount && <b className={s.count}>{right}</b>}
          </>
        }
      />
      {!released && playing && (
        <p className={p.sub} aria-hidden="true">
          🤚 Die Wippe wird festgehalten.
        </p>
      )}
      <div className={t.btns}>
        <button
          className={`${t.btn} ${t.alt}`}
          aria-label="Klotz wegnehmen"
          disabled={!playing || added === 0}
          onClick={() => change(-1)}
        >
          − 🧱
        </button>
        <button
          className={`${t.btn} ${t.alt}`}
          aria-label="Klotz dazulegen"
          disabled={!playing || right >= MAX_BLOCKS}
          onClick={() => change(1)}
        >
          + 🧱
        </button>
        <button
          className={t.btn}
          disabled={!playing || released}
          onClick={release}
        >
          ⚖️ Loslassen
        </button>
      </div>
    </>
  )
}

function factLabel(f: Fact): string {
  const name = (side: string[]) => {
    const blocks = side.filter((x) => x === BLOCK).length
    const things = side.filter((x) => x !== BLOCK)
    return [...things, blocks ? `${blocks} Klötze` : '']
      .filter(Boolean)
      .join(' und ')
  }
  return `${name(f.left)} wiegt so viel wie ${name(f.right)}`
}

function EquationBoard({ round, task }: BoardProps<'equation'>) {
  const [wrong, setWrong] = useState<readonly number[]>([])
  const [solved, setSolved] = useState(false)
  return (
    <>
      <div className={s.facts}>
        {task.facts.map((f, i) => (
          <Seesaw
            key={i}
            small
            tilt={0}
            label={factLabel(f)}
            left={<Load items={f.left} size={34} />}
            right={<Load items={f.right} size={34} />}
          />
        ))}
      </div>
      <div className={s.ask}>
        <Art emoji={task.ask} size={48} />
        <span>=</span>
        <b>{solved ? task.answer : '?'}</b>
        <Block />
      </div>
      {round.help > 0 && (
        <p className={p.sub}>
          Ersetze, was du schon weisst: Wie viele Klötze ist{' '}
          {task.facts[0].left[0]}?
        </p>
      )}
      <div className={p.options}>
        {task.options.map((n) => (
          <button
            key={n}
            className={`${t.btn} ${t.alt} ${p.option}`}
            disabled={wrong.includes(n) || round.phase !== 'play'}
            onClick={() => {
              if (n === task.answer) {
                setSolved(true)
                round.solve()
              } else {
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
