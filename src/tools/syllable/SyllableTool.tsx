import { useState } from 'react'
import Art from '../../components/Art'
import { noise, speak, tone } from '../../lib/audio'
import t from '../tool.module.css'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useRound, type Round } from '../play/useRound'
import type { Word } from '../words/words'
import s from './syllable.module.css'
import {
  MAX_BEATS,
  spoken,
  syllableQuestion,
  syllableKey,
  syllableSay,
  syllableTask,
  type SyllableTask,
} from './tasks'

/** Silben-Trommel: Wörter in Silben zerlegen und Silbenzahlen vergleichen. */
export default function SyllableTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 6,
    make: syllableTask,
    taskKey: syllableKey,
  })
  const task = round.task
  return (
    <PlayShell game={game} round={round} say={syllableSay(task)}>
      <p className={p.question}>{syllableQuestion(task)}</p>
      {task.kind === 'drum' ? (
        <DrumBoard key={round.tick} round={round} word={task.word} />
      ) : (
        <PickBoard key={round.tick} round={round} task={task} />
      )}
    </PlayShell>
  )
}

/** Das Wort in Silben, abwechselnd eingefärbt (für den Tipp). */
function Split({ word }: { word: Word }) {
  return (
    <span className={s.split}>
      {word.syllables.map((syl, i) => (
        <span key={i} className={i % 2 ? s.b : s.a}>
          {syl}
        </span>
      ))}
    </span>
  )
}

function DrumBoard({
  round,
  word,
}: {
  round: Round<SyllableTask>
  word: Word
}) {
  const [beats, setBeats] = useState(0)
  const playing = round.phase === 'play'
  const help = round.help > 0

  const hit = () => {
    if (!playing || beats >= MAX_BEATS) return
    noise(0.08, 0.35)
    tone(110, 0.18, 'sine', 0.35)
    setBeats(beats + 1)
  }

  const check = () => {
    if (beats === word.syllables.length) {
      round.solve()
      return
    }
    setBeats(0)
    speak(spoken(word))
    round.miss(`Sprich langsam mit und trommle nochmal!`)
  }

  return (
    <>
      <button
        className={s.picture}
        aria-label={`${word.word} anhören`}
        onClick={() => speak(help ? spoken(word) : word.word)}
      >
        <Art emoji={word.emoji} size={88} />
        {help && <Split word={word} />}
      </button>
      <div className={s.beats} aria-label={`${beats} Mal getrommelt`}>
        {Array.from(
          { length: Math.max(beats, help ? word.syllables.length : 0) },
          (_, i) => (
            <span key={i} className={i < beats ? s.beat : s.ghost} />
          ),
        )}
      </div>
      <div className={s.drumRow}>
        <button
          className={s.drum}
          aria-label="Trommeln"
          disabled={!playing}
          onClick={hit}
        >
          <Art emoji="🥁" size={84} />
        </button>
      </div>
      <div className={t.btns}>
        <button
          className={`${t.btn} ${t.sm} ${t.alt}`}
          disabled={!playing || beats === 0}
          onClick={() => setBeats(0)}
        >
          ↺ Nochmal
        </button>
        <button
          className={t.btn}
          disabled={!playing || beats === 0}
          onClick={check}
        >
          ✅ Fertig
        </button>
      </div>
    </>
  )
}

function PickBoard({
  round,
  task,
}: {
  round: Round<SyllableTask>
  task: Exclude<SyllableTask, { kind: 'drum' }>
}) {
  const [wrong, setWrong] = useState<readonly string[]>([])
  const help = round.help > 0
  return (
    <div
      className={s.options}
      style={{ gridTemplateColumns: `repeat(${task.options.length}, 1fr)` }}
    >
      {task.options.map((w) => {
        const out = wrong.includes(w.emoji)
        return (
          <button
            key={w.emoji}
            className={s.option}
            aria-label={w.word}
            disabled={out || round.phase !== 'play'}
            onClick={() => {
              if (w === task.answer) {
                speak(spoken(w))
                round.solve()
                return
              }
              setWrong([...wrong, w.emoji])
              speak(spoken(w))
              const n = w.syllables.length
              round.miss(
                `${w.word} hat ${n === 1 ? 'eine Silbe' : `${n} Silben`}.`,
              )
            }}
          >
            <Art emoji={w.emoji} size={56} />
            {(help || out) && <Split word={w} />}
          </button>
        )
      })}
    </div>
  )
}
