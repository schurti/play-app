import { useState, type CSSProperties } from 'react'
import Art from '../../components/Art'
import { tone } from '../../lib/audio'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useRound, type Round } from '../play/useRound'
import s from './spot.module.css'
import { spotKey, spotSay, spotTask, type Cell, type SpotTask } from './tasks'

/** Unterschiede finden: zwei Bilder vergleichen. */
export default function SpotTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 4,
    make: spotTask,
    taskKey: spotKey,
  })
  const n = round.task.diffs.length
  return (
    <PlayShell game={game} round={round} say={spotSay(round.task)}>
      <p className={p.question}>
        {n === 1 ? 'Was ist unten anders?' : `Finde ${n} Unterschiede!`}
      </p>
      <Board key={round.tick} round={round} task={round.task} />
    </PlayShell>
  )
}

/** Leicht versetzt, damit das Bild nicht wie ein Raster wirkt (in beiden Bildern gleich) */
function offset(i: number): CSSProperties {
  return {
    translate: `${((i * 37) % 11) - 5}px ${((i * 53) % 9) - 4}px`,
  }
}

function Thing({ cell, i, size }: { cell: Cell; i: number; size: number }) {
  if (!cell) return null
  return (
    <span
      className={`${s.thing} ${cell.small ? s.small : ''}`}
      style={offset(i)}
    >
      <Art emoji={cell.emoji} size={size} />
    </span>
  )
}

function Board({ round, task }: { round: Round<SpotTask>; task: SpotTask }) {
  const [found, setFound] = useState<readonly number[]>([])
  const [shaking, setShaking] = useState<number | null>(null)
  const size = task.cols * task.rows > 12 ? 38 : task.cols > 3 ? 44 : 52
  const grid = {
    gridTemplateColumns: `repeat(${task.cols}, 1fr)`,
  } as CSSProperties
  const next = task.diffs.find((d) => !found.includes(d))

  const tap = (i: number) => {
    if (round.phase !== 'play' || found.includes(i)) return
    if (task.diffs.includes(i)) {
      const now = [...found, i]
      setFound(now)
      tone(660 + now.length * 70, 0.1)
      if (now.length === task.diffs.length) round.solve()
    } else {
      setShaking(i)
      round.miss('Da ist alles gleich. Schau nochmal genau!')
    }
  }

  return (
    <>
      <div
        className={`${s.picture} ${s.model}`}
        style={grid}
        role="img"
        aria-label={`Vorlage: ${task.scene}`}
      >
        {task.top.map((cell, i) => (
          <div key={i} className={s.cell}>
            <Thing cell={cell} i={i} size={size} />
            {found.includes(i) && <span className={s.ring} />}
          </div>
        ))}
      </div>
      <div className={s.picture} style={grid}>
        {task.bottom.map((cell, i) => (
          <button
            key={i}
            className={[
              s.cell,
              shaking === i ? s.shake : '',
              round.help > 0 && i === next ? s.hint : '',
            ].join(' ')}
            aria-label={`Feld ${i + 1}`}
            aria-pressed={found.includes(i)}
            onAnimationEnd={() => setShaking(null)}
            onClick={() => tap(i)}
          >
            <Thing cell={cell} i={i} size={size} />
            {found.includes(i) && <span className={s.ring} />}
          </button>
        ))}
      </div>
      <p className={p.sub}>
        {found.length} von {task.diffs.length} gefunden
      </p>
    </>
  )
}
