import { useState } from 'react'
import Art from '../../components/Art'
import { tone } from '../../lib/audio'
import { pickFresh } from '../../lib/session'
import LevelPicker from '../LevelPicker'
import NewButton from '../NewButton'
import t from '../tool.module.css'
import type { ToolProps } from '../ToolProps'
import { TERM_DECKS, type TermDeck } from './decks'
import type { TermCard } from './parse'

interface Draw {
  level: number
  card: TermCard
}

/** «Ein Leuchtturm» und «Leuchtturm» sind dasselbe Motiv. */
const cardKey = (c: TermCard) => c.word.replace(/^Eine? /, '')

const drawCard = (id: string, deck: TermDeck, level: number): Draw => ({
  level,
  card: pickFresh(`term:${id}`, deck.levels[level].cards, cardKey),
})

/**
 * Schlägt einen Begriff aus dem Stapel des Spiels vor. Kein Begriff
 * kommt in einer Session zweimal, auch nicht auf einer anderen Stufe, bis der
 * Stapel durch ist.
 */
export default function TermTool({ game }: ToolProps) {
  const deck = TERM_DECKS[game.id]
  if (!deck) return null
  return <TermCards key={game.id} id={game.id} deck={deck} />
}

function TermCards({ id, deck }: { id: string; deck: TermDeck }) {
  const [draw, setDraw] = useState(() => drawCard(id, deck, 0))
  const [shown, setShown] = useState(!deck.secret)
  const [hint, setHint] = useState(false)
  const card = draw.card
  const level = deck.levels[draw.level]

  const reset = () => {
    setShown(!deck.secret)
    setHint(false)
  }
  const next = () => {
    reset()
    setDraw(drawCard(id, deck, draw.level))
  }

  return (
    <>
      {deck.levels.length > 1 && (
        <LevelPicker
          labels={deck.levels.map((l) => l.label)}
          active={draw.level}
          note={level.note}
          onPick={(i) => {
            setDraw(drawCard(id, deck, i))
            reset()
          }}
        />
      )}
      {shown ? (
        <div className={t.card}>
          {card.emoji && (
            <div className={t.huge}>
              <Art emoji={card.emoji} size={96} />
            </div>
          )}
          <div className={t.big}>{card.word}</div>
          {card.hint && (deck.hint === 'show' || hint) && (
            <div className={t.hint}>{card.hint}</div>
          )}
          <div className={t.task}>{deck.task}</div>
        </div>
      ) : (
        <button className={t.secret} onClick={() => setShown(true)}>
          🤫 Nur wer dran ist: hier tippen
        </button>
      )}
      {shown && card.hint && deck.hint === 'tap' && !hint && (
        <div className={t.btns}>
          <button
            className={`${t.btn} ${t.alt} ${t.sm}`}
            onClick={() => setHint(true)}
          >
            {deck.hintLabel ?? '💡 Lösung'}
          </button>
        </div>
      )}
      {deck.guess ? (
        <div className={t.btns}>
          <button
            className={t.btn}
            onClick={() => {
              tone(988, 0.08)
              next()
            }}
          >
            🎉 Erraten!
          </button>
          <button
            className={`${t.btn} ${t.alt}`}
            onClick={() => {
              tone(440, 0.08)
              next()
            }}
          >
            ⏭️ Weiter
          </button>
        </div>
      ) : (
        <NewButton label={deck.next ?? 'Neuer Begriff'} onNew={next} />
      )}
    </>
  )
}
