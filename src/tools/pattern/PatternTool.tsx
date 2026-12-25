import { Fragment, useState } from 'react'
import Art from '../../components/Art'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useRound, type Round } from '../play/useRound'
import { SHAPES } from '../shape/shapes'
import s from './pattern.module.css'
import {
  COLORS,
  itemKey,
  itemName,
  patternQuestion,
  patternSay,
  patternTask,
  patternKey,
  type Item,
  type PatternTask,
} from './tasks'

/** Muster-Kette: Muster erkennen und fortsetzen, ab 6 Jahren Zahlenreihen. */
export default function PatternTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 6,
    make: patternTask,
    taskKey: patternKey,
  })
  return (
    <PlayShell game={game} round={round} say={patternSay(round.task)}>
      <p className={p.question}>{patternQuestion(round.task)}</p>
      <Board key={round.tick} round={round} task={round.task} />
    </PlayShell>
  )
}

function ItemView({ item, size }: { item: Item; size: number }) {
  switch (item.kind) {
    case 'bead':
      return (
        <span
          className={s.bead}
          style={{ width: size, height: size, background: COLORS[item.color] }}
        />
      )
    case 'shape':
      return (
        <svg
          viewBox="0 0 120 120"
          width={size}
          height={size}
          fill={COLORS[item.color]}
          aria-hidden="true"
        >
          {SHAPES[item.shape]}
        </svg>
      )
    case 'emoji':
      return <Art emoji={item.emoji} size={size} />
    case 'num':
      return <span className={s.num}>{item.n}</span>
  }
}

function Board({
  round,
  task,
}: {
  round: Round<PatternTask>
  task: PatternTask
}) {
  const [wrong, setWrong] = useState<readonly string[]>([])
  const [filled, setFilled] = useState(false)
  const help = round.help > 0
  const size = task.seq.length > 8 ? 30 : 36

  return (
    <>
      <div
        className={s.chain}
        aria-label={`Kette: ${task.seq.map((it) => (it ? itemName(it) : 'Lücke')).join(', ')}`}
      >
        {task.seq.map((it, i) => {
          // Tipp: der sich wiederholende Teil ist eingerahmt, Zahlen zeigen ihre Abstände
          const cut = help && task.unit && i > 0 && i % task.unit === 0
          const step =
            help && task.steps && i > 0 && i <= task.steps.length
              ? task.steps[i - 1]
              : null
          return (
            <Fragment key={i}>
              {cut && <span className={s.cut} aria-hidden="true" />}
              {step !== null && (
                <span className={s.step} aria-hidden="true">
                  {step > 0 ? `+${step}` : `−${-step}`}
                </span>
              )}
              <span
                className={`${s.link} ${help && task.unit && i < task.unit ? s.unit : ''} ${it ? '' : s.gap} ${!it && filled ? s.filled : ''}`}
              >
                {it ? (
                  <ItemView item={it} size={size} />
                ) : filled ? (
                  <ItemView item={task.answer} size={size} />
                ) : (
                  '?'
                )}
              </span>
            </Fragment>
          )
        })}
      </div>
      <div className={p.options}>
        {task.options.map((opt) => {
          const key = itemKey(opt)
          return (
            <button
              key={key}
              className={s.option}
              aria-label={itemName(opt)}
              disabled={wrong.includes(key) || round.phase !== 'play'}
              onClick={() => {
                if (key === itemKey(task.answer)) {
                  setFilled(true)
                  round.solve()
                } else {
                  setWrong([...wrong, key])
                  round.miss()
                }
              }}
            >
              <ItemView item={opt} size={44} />
            </button>
          )
        })}
      </div>
    </>
  )
}
