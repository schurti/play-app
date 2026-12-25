import { useState, type CSSProperties } from 'react'
import Art from '../../components/Art'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useRound, type Round } from '../play/useRound'
import s from './shadow.module.css'
import { shadowKey, shadowTask, type ShadowTask } from './tasks'

/** Schatten-Finder: Welcher Schatten gehört zum Bild? */
export default function ShadowTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 6,
    make: shadowTask,
    taskKey: shadowKey,
  })
  const turned = round.task.turns.some((t) => t !== 0)
  return (
    <PlayShell
      game={game}
      round={round}
      say={
        turned
          ? 'Welcher Schatten gehört zum Bild? Die Schatten sind gedreht.'
          : 'Welcher Schatten gehört zum Bild?'
      }
    >
      <p className={p.question}>Welcher Schatten gehört zum Bild?</p>
      {turned && <p className={p.sub}>Achtung, die Schatten sind gedreht!</p>}
      <Board key={round.tick} round={round} task={round.task} />
    </PlayShell>
  )
}

function Board({
  round,
  task,
}: {
  round: Round<ShadowTask>
  task: ShadowTask
}) {
  const [wrong, setWrong] = useState<readonly number[]>([])
  const [picked, setPicked] = useState<number | null>(null)
  // Der Tipp blendet falsche Schatten aus, einer bleibt aber immer stehen
  const wrongIdx = task.options
    .map((o, i) => (o === task.target ? -1 : i))
    .filter((i) => i >= 0)
  const hidden = wrongIdx.slice(0, Math.min(round.help, wrongIdx.length - 1))

  return (
    <>
      <div className={s.target}>
        <Art emoji={task.target} size={104} />
      </div>
      <div
        className={s.options}
        style={{
          gridTemplateColumns: `repeat(${task.options.length > 4 ? 3 : task.options.length}, minmax(0, 1fr))`,
        }}
      >
        {task.options.map((o, i) => (
          <button
            key={i}
            className={`${s.option} ${picked === i ? s.right : ''}`}
            aria-label={`Schatten ${i + 1}`}
            disabled={
              wrong.includes(i) || hidden.includes(i) || round.phase !== 'play'
            }
            onClick={() => {
              if (o === task.target) {
                setPicked(i)
                round.solve()
              } else {
                setWrong([...wrong, i])
                round.miss('Schau dir den Umriss genau an!')
              }
            }}
          >
            <span
              className={`${s.shadow} ${picked === i ? s.lit : ''}`}
              style={{ '--turn': `${task.turns[i]}deg` } as CSSProperties}
            >
              <Art emoji={o} size={task.options.length > 4 ? 64 : 76} />
            </span>
          </button>
        ))}
      </div>
    </>
  )
}
