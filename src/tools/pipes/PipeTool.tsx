import { useState, type CSSProperties } from 'react'
import Art from '../../components/Art'
import { tone } from '../../lib/audio'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useRound, type Round } from '../play/useRound'
import w from './pipes.module.css'
import {
  BASE,
  E,
  flows,
  minTaps,
  N,
  pipeKey,
  pipeSay,
  pipeTask,
  S,
  W,
  wet,
  type Pipe,
  type PipeTask,
} from './tasks'

/** Wasser-Leitung: Rohre drehen, bis das Wasser zur Blume fliesst. */
export default function PipeTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 4,
    make: pipeTask,
    taskKey: pipeKey,
  })
  return (
    <PlayShell game={game} round={round} say={pipeSay()}>
      <p className={p.question}>Hilf dem Wasser zur Blume!</p>
      <p className={p.sub}>Tippe ein Rohr an, dann dreht es sich.</p>
      <Board key={round.tick} round={round} task={round.task} />
    </PlayShell>
  )
}

const ARMS: [number, string][] = [
  [N, 'M50 50V0'],
  [E, 'M50 50H100'],
  [S, 'M50 50V100'],
  [W, 'M50 50H0'],
]

/** Ein Rohrstück, ungedreht gezeichnet; gedreht wird mit CSS */
function PipeShape({ pipe, wet }: { pipe: Pipe; wet: boolean }) {
  const mask = BASE[pipe.kind]
  const d = ARMS.filter(([bit]) => mask & bit)
    .map(([, path]) => path)
    .join(' ')
  return (
    <svg viewBox="0 0 100 100" className={w.svg} aria-hidden="true">
      <path d={d} className={w.casing} />
      <path d={d} className={wet ? w.water : w.empty} />
    </svg>
  )
}

function Board({ round, task }: { round: Round<PipeTask>; task: PipeTask }) {
  const [tiles, setTiles] = useState(task.tiles)
  const [taps, setTaps] = useState(0)
  const [least] = useState(() => minTaps(task))
  const { cols, rows } = task
  const water = wet(task, tiles)
  const done = flows(task, tiles)
  const playing = round.phase === 'play'

  const turn = (i: number) => {
    const tile = tiles[i]
    if (!playing || !tile) return
    const next = tiles.map((t, k) =>
      k === i && t ? { ...t, turns: t.turns + 1 } : t,
    )
    setTiles(next)
    setTaps(taps + 1)
    tone(500 + (taps % 6) * 40, 0.05)
    if (flows(task, next)) {
      tone(300, 0.4, 'sine', 0.08)
      // Viel mehr Tippen als nötig: beim nächsten Mal nicht schwieriger
      round.solve({ clean: taps + 1 <= least + task.path.length })
    }
  }

  return (
    <div
      className={w.board}
      style={
        {
          gridTemplateColumns: `0.7fr repeat(${cols}, 1fr) 0.7fr`,
          '--cols': cols,
        } as CSSProperties
      }
    >
      {Array.from({ length: rows }, (_, r) => (
        <div key={r} className={w.row}>
          <span className={w.side}>
            {r === task.inRow && (
              <>
                <Art emoji="💧" size={40} />
                <i className={`${w.stub} ${w.stubIn}`} />
              </>
            )}
          </span>
          {Array.from({ length: cols }, (_, c) => {
            const i = r * cols + c
            const tile = tiles[i]
            return (
              <button
                key={c}
                className={[
                  w.tile,
                  round.help > 0 && task.path.includes(i) ? w.hint : '',
                ].join(' ')}
                aria-label={`Rohr ${r + 1}-${c + 1}`}
                disabled={!tile || !playing}
                onClick={() => turn(i)}
              >
                {tile && (
                  <span
                    className={w.turner}
                    style={
                      { '--turn': `${tile.turns * 90}deg` } as CSSProperties
                    }
                  >
                    <PipeShape pipe={tile} wet={water.has(i)} />
                  </span>
                )}
              </button>
            )
          })}
          <span className={w.side}>
            {r === task.outRow && (
              <>
                <i className={`${w.stub} ${w.stubOut} ${done ? w.full : ''}`} />
                <Art emoji={done ? '🌻' : '🌱'} size={44} />
              </>
            )}
          </span>
        </div>
      ))}
    </div>
  )
}
