import { useState } from 'react'
import Art from '../../components/Art'
import { speak, tone } from '../../lib/audio'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useRound, type Round } from '../play/useRound'
import s from './sound.module.css'
import {
  soundKey,
  soundQuestion,
  soundSay,
  soundTask,
  type SoundTask,
} from './tasks'

/** Laut-Lok: Tierlaute, Anfangslaute, Buchstaben und Wörter legen. */
export default function SoundTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 6,
    make: soundTask,
    taskKey: soundKey,
  })
  const task = round.task
  return (
    <PlayShell game={game} round={round} say={soundSay(task)}>
      <p className={p.question}>{soundQuestion(task)}</p>
      <Board key={round.tick} round={round} task={task} />
    </PlayShell>
  )
}

function Board({ round, task }: { round: Round<SoundTask>; task: SoundTask }) {
  return (
    <>
      <div className={s.train}>
        <span className={s.lok} aria-hidden="true">
          <Art emoji="🚂" size={64} />
        </span>
        <span className={s.sign}>
          {task.kind === 'animal' && (
            <span className={s.bubble}>{task.animal.sound}!</span>
          )}
          {task.kind === 'like' && (
            <button
              className={s.pic}
              aria-label={`${task.ref.word} anhören`}
              onClick={() => speak(task.ref.word)}
            >
              <Art emoji={task.ref.emoji} size={56} />
            </button>
          )}
          {task.kind === 'letter' && (
            <span className={s.letter}>{task.letter}</span>
          )}
          {task.kind === 'build' && (
            <button
              className={s.pic}
              aria-label={`${task.target.word} anhören`}
              onClick={() => speak(task.target.word)}
            >
              <Art emoji={task.target.emoji} size={56} />
            </button>
          )}
        </span>
      </div>
      {task.kind === 'build' ? (
        <BuildBoard round={round} task={task} />
      ) : (
        <ChoiceBoard round={round} task={task} />
      )}
    </>
  )
}

interface Choice {
  emoji: string
  name: string
  right: boolean
  /** Hinweis bei falscher Wahl */
  hint?: string
}

function choices(task: Exclude<SoundTask, { kind: 'build' }>): Choice[] {
  if (task.kind === 'animal') {
    return task.options.map((a) => ({
      emoji: a.emoji,
      name: a.name,
      right: a === task.animal,
      hint: `${a.name[0].toUpperCase()}${a.name.slice(1)} macht „${a.sound}“.`,
    }))
  }
  return task.options.map((w) => ({
    emoji: w.emoji,
    name: w.word,
    right: w === task.answer,
  }))
}

function ChoiceBoard({
  round,
  task,
}: {
  round: Round<SoundTask>
  task: Exclude<SoundTask, { kind: 'build' }>
}) {
  const [wrong, setWrong] = useState<readonly string[]>([])
  const [picked, setPicked] = useState<string | null>(null)
  const list = choices(task)
  // Tipp: unter den Bildern steht der Name, der richtige Anfangsbuchstabe hervorgehoben
  const showNames = round.help > 0 && task.kind !== 'animal'
  return (
    <div
      className={s.options}
      style={{
        gridTemplateColumns: `repeat(${Math.min(list.length, 4)}, 1fr)`,
      }}
    >
      {list.map((c) => (
        <button
          key={c.emoji}
          className={`${s.option} ${picked === c.emoji ? s.boarded : ''}`}
          aria-label={c.name}
          disabled={wrong.includes(c.emoji) || round.phase !== 'play'}
          onClick={() => {
            if (c.right) {
              setPicked(c.emoji)
              round.solve()
            } else {
              setWrong([...wrong, c.emoji])
              speak(c.hint ?? c.name)
              round.miss(c.hint)
            }
          }}
        >
          <Art emoji={c.emoji} size={60} />
          {showNames && (
            <span className={s.name}>
              <b>{c.name[0]}</b>
              {c.name.slice(1)}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

function BuildBoard({
  round,
  task,
}: {
  round: Round<SoundTask>
  task: Extract<SoundTask, { kind: 'build' }>
}) {
  const word = task.target.word.toUpperCase()
  const [used, setUsed] = useState<readonly number[]>([])
  const [shake, setShake] = useState<number | null>(null)
  const placed = used.map((i) => task.tiles[i])

  const tap = (i: number) => {
    if (round.phase !== 'play' || used.includes(i)) return
    const next = word[placed.length]
    if (task.tiles[i] !== next) {
      setShake(i)
      round.miss(`Hör genau hin: ${task.target.word}`)
      speak(task.target.word)
      return
    }
    const now = [...used, i]
    setUsed(now)
    setShake(null)
    tone(500 + now.length * 60, 0.07)
    if (now.length === word.length) {
      speak(task.target.word)
      round.solve()
    }
  }

  return (
    <>
      <div
        className={s.slots}
        aria-label={`Wort mit ${word.length} Buchstaben`}
      >
        {[...word].map((ch, i) => (
          <span
            key={i}
            className={`${s.slot} ${i < placed.length ? s.filled : ''}`}
          >
            {i < placed.length ? placed[i] : round.help > 0 ? <i>{ch}</i> : ''}
          </span>
        ))}
      </div>
      <div className={s.tiles}>
        {task.tiles.map((ch, i) => (
          <button
            key={`${i}-${shake === i ? round.feedback?.id : ''}`}
            className={`${s.tile} ${shake === i ? s.shake : ''} ${used.includes(i) ? s.used : ''}`}
            disabled={used.includes(i) || round.phase !== 'play'}
            onClick={() => tap(i)}
          >
            {ch}
          </button>
        ))}
      </div>
    </>
  )
}
