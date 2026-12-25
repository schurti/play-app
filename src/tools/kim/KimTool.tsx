import { useState } from 'react'
import Art from '../../components/Art'
import { useTimers } from '../../hooks/useTimers'
import { tone } from '../../lib/audio'
import t from '../tool.module.css'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useRound, type Round } from '../play/useRound'
import k from './kim.module.css'
import { kimKey, kimSay, kimTask, type KimTask } from './tasks'

/** So lange liegt das Tuch über dem Tablett (ms) */
export const COVER_MS = 1600

/** Was ist weg? Dinge anschauen, Augen zu, dann fehlt etwas. */
export default function KimTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 5,
    make: kimTask,
    taskKey: kimKey,
  })
  return (
    <PlayShell game={game} round={round} say={kimSay(round.task)}>
      <Board key={round.tick} round={round} task={round.task} />
    </PlayShell>
  )
}

type Stage = 'look' | 'cover' | 'guess'

function Board({ round, task }: { round: Round<KimTask>; task: KimTask }) {
  const timers = useTimers()
  const [stage, setStage] = useState<Stage>('look')
  const [found, setFound] = useState<readonly string[]>([])
  const [tapped, setTapped] = useState<readonly number[]>([])
  const [wrong, setWrong] = useState<readonly string[]>([])
  const playing = round.phase === 'play'
  const two = task.missing.length > 1

  const close = () => {
    setStage('cover')
    tone(330, 0.2, 'sine', 0.1)
    timers.later(() => {
      setStage('guess')
      tone(660, 0.08)
    }, COVER_MS)
  }

  const guess = (item: string) => {
    if (!playing || found.includes(item)) return
    if (task.missing.includes(item)) {
      const now = [...found, item]
      setFound(now)
      tone(700, 0.08)
      if (now.length === task.missing.length) round.solve()
    } else {
      setWrong([...wrong, item])
      round.miss('Das war gar nicht auf dem Tablett.')
    }
  }

  const tapSpot = (i: number) => {
    if (!playing || tapped.includes(i)) return
    if (task.swapped.includes(i)) {
      const now = [...tapped, i]
      setTapped(now)
      tone(700, 0.08)
      if (now.length === 2) round.solve()
    } else {
      round.miss('Das liegt noch am gleichen Platz.')
    }
  }

  // Tipp: falsche Antworten ausblenden, beim Tauschen einen Platz zeigen
  const hidden = task.options
    .filter((o) => !task.missing.includes(o))
    .slice(0, round.help)
  const hint =
    round.help > 0 ? task.swapped.find((i) => !tapped.includes(i)) : -1

  const question =
    stage === 'look'
      ? 'Schau dir alles gut an!'
      : stage === 'cover'
        ? 'Augen zu …'
        : task.mode === 'swap'
          ? 'Welche zwei haben den Platz getauscht?'
          : two
            ? 'Welche zwei Dinge sind weg?'
            : 'Was ist weg?'

  const shown = stage === 'look' ? task.before : task.after
  const big = task.before.length <= 4

  return (
    <>
      <p className={p.question}>{question}</p>
      {stage === 'look' && (
        <p className={p.sub}>
          {task.mode === 'swap'
            ? 'Danach tauschen zwei die Plätze.'
            : two
              ? 'Danach sind zwei Dinge weg.'
              : 'Danach ist etwas weg.'}
        </p>
      )}
      <div className={`${k.tray} ${big ? k.big : ''}`}>
        {shown.map((item, i) =>
          task.mode === 'swap' && stage === 'guess' ? (
            <button
              key={i}
              className={[
                k.spot,
                tapped.includes(i) ? k.right : '',
                hint === i ? k.hint : '',
              ].join(' ')}
              aria-label={`Platz ${i + 1}`}
              aria-pressed={tapped.includes(i)}
              disabled={!playing}
              onClick={() => tapSpot(i)}
            >
              {item && <Art emoji={item} size={big ? 72 : 56} />}
            </button>
          ) : (
            <span
              key={i}
              className={`${k.spot} ${item === null ? k.gap : ''}`}
              role="img"
              aria-label={item === null ? 'leerer Platz' : item}
            >
              {item && <Art emoji={item} size={big ? 72 : 56} />}
            </span>
          ),
        )}
        {stage === 'cover' && (
          <div className={k.cloth} aria-hidden="true">
            🙈
          </div>
        )}
      </div>
      {stage === 'look' && (
        <div className={t.btns}>
          <button className={t.btn} onClick={close}>
            🙈 Augen zu!
          </button>
        </div>
      )}
      {stage === 'guess' && task.mode === 'missing' && (
        <div className={k.options}>
          {task.options.map((o) => (
            <button
              key={o}
              className={`${k.option} ${found.includes(o) ? k.right : ''}`}
              aria-label={o}
              aria-pressed={found.includes(o)}
              disabled={!playing || wrong.includes(o) || hidden.includes(o)}
              onClick={() => guess(o)}
            >
              <Art emoji={o} size={56} />
            </button>
          ))}
        </div>
      )}
    </>
  )
}
