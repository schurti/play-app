import { useEffect, useState } from 'react'
import Art from '../../components/Art'
import { useTimers } from '../../hooks/useTimers'
import { tone } from '../../lib/audio'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useRound, type Round } from '../play/useRound'
import { pairsTask, rate, type Face, type PairsTask } from './deck'
import s from './pairs.module.css'

/** Ein Fehlgriff bleibt so lange sichtbar (ms). */
export const MISMATCH_MS = 900
/** Tipp: alle offenen Karten kurz zeigen (ms). */
export const PEEK_MS = 1000

/** Paare finden: Memory mit Bildern, später mit Zahl und Menge oder „Was gehört zusammen?“. */
export default function PairsTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 3,
    make: pairsTask,
    // Ein Spielfeld dauert länger als eine Rechenaufgabe: schneller anpassen
    rules: { up: 1, down: 2 },
  })
  const say = round.task.rule ?? 'Finde die Paare!'
  return (
    <PlayShell game={game} round={round} say={say}>
      <p className={p.question}>{say}</p>
      <Board key={round.tick} round={round} task={round.task} />
    </PlayShell>
  )
}

function Board({ round, task }: { round: Round<PairsTask>; task: PairsTask }) {
  const timers = useTimers()
  const [open, setOpen] = useState<readonly number[]>([])
  const [matched, setMatched] = useState<ReadonlySet<number>>(() => new Set())
  const [misses, setMisses] = useState(0)

  // Vorschau am Anfang (Nummer 0) und jeder Tipp (Nummer = Anzahl Tipps):
  // alle Karten offen, bis der Timer für genau diese Nummer abgelaufen ist.
  const token = round.help
  const duration = token === 0 ? task.preview : PEEK_MS
  const [hiddenToken, setHiddenToken] = useState(-1)
  const peeking = duration > 0 && hiddenToken !== token
  useEffect(() => {
    if (duration === 0) return
    const id = timers.later(() => setHiddenToken(token), duration)
    return () => timers.clear(id)
  }, [token, duration, timers])

  const pairs = task.cards.length / 2
  const busy = open.length === 2 || peeking || round.phase !== 'play'

  const flip = (id: number) => {
    const card = task.cards[id]
    if (busy || open.includes(id) || matched.has(card.pair)) return
    if (open.length === 0) {
      setOpen([id])
      tone(600, 0.06)
      return
    }
    const first = task.cards[open[0]]
    if (first.pair === card.pair) {
      const next = new Set(matched).add(card.pair)
      setMatched(next)
      setOpen([])
      tone(784, 0.1)
      tone(1046, 0.14, 'triangle', 0.18, 0.08)
      if (next.size === pairs) {
        const r = rate(misses, pairs)
        round.solve(
          r === 'struggled' ? { struggled: true } : { clean: r === 'clean' },
        )
      }
      return
    }
    setOpen([open[0], id])
    setMisses(misses + 1)
    tone(300, 0.08, 'sine', 0.08)
    timers.later(() => setOpen([]), MISMATCH_MS)
  }

  const size = [0, 0, 64, 56, 50, 42][task.cols] ?? 48
  return (
    <div
      className={s.grid}
      style={{ gridTemplateColumns: `repeat(${task.cols}, 1fr)` }}
    >
      {task.cards.map((card) => {
        const done = matched.has(card.pair)
        const up = done || open.includes(card.id) || peeking
        return (
          <button
            key={card.id}
            className={`${s.card} ${up ? s.up : ''} ${done ? s.done : ''}`}
            aria-label={up ? `Karte ${label(card.face)}` : 'Verdeckte Karte'}
            onClick={() => flip(card.id)}
          >
            <span className={s.inner}>
              <span className={s.back} aria-hidden="true">
                ?
              </span>
              <span className={s.face} aria-hidden="true">
                <FaceView face={card.face} size={size} />
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

function label(face: Face): string {
  if ('emoji' in face) return face.emoji
  if ('number' in face) return `Zahl ${face.number}`
  return `${face.dots} Punkte`
}

function FaceView({ face, size }: { face: Face; size: number }) {
  if ('emoji' in face) return <Art emoji={face.emoji} size={size} />
  if ('number' in face) return <span className={s.number}>{face.number}</span>
  return (
    <span className={s.dots}>
      {Array.from({ length: face.dots }, (_, i) => (
        <i key={i} />
      ))}
    </span>
  )
}
