import { useState } from 'react'
import Art from '../../components/Art'
import { tone } from '../../lib/audio'
import { pickFresh } from '../../lib/session'
import LevelPicker from '../LevelPicker'
import t from '../tool.module.css'
import { EXPLAIN, type ExplainCard, type ExplainLevel } from './cards'

const LEVELS: readonly (readonly [ExplainLevel, string])[] = [
  ['bild', '🖼️ Bild-Karten'],
  ['wort', '🔤 Wort-Karten'],
]

interface Deck {
  level: ExplainLevel
  card: ExplainCard
}

const newDeck = (level: ExplainLevel): Deck => ({
  level,
  card: pickFresh('explain', EXPLAIN[level], (c) => c.word),
})

/** Keine Karte kommt in einer Session zweimal, bis alle dran waren. */
export default function ExplainTool() {
  const [deck, setDeck] = useState(() => newDeck('bild'))
  const [shown, setShown] = useState(false)
  const card = deck.card

  const next = (ok: boolean) => {
    tone(ok ? 988 : 440, 0.08)
    setShown(false)
    setDeck(newDeck(deck.level))
  }

  return (
    <>
      <LevelPicker
        labels={LEVELS.map(([, label]) => label)}
        active={LEVELS.findIndex(([level]) => level === deck.level)}
        note={
          deck.level === 'bild'
            ? 'Für alle, auch ohne Lesen'
            : 'Für Kinder, die lesen können, und Erwachsene'
        }
        onPick={(i) => {
          setDeck(newDeck(LEVELS[i][0]))
          setShown(false)
        }}
      />
      {shown ? (
        <div className={t.card}>
          <div className={t.kind}>{card.kind}</div>
          {card.emoji && (
            <div className={t.huge}>
              <Art emoji={card.emoji} size={96} />
            </div>
          )}
          <div className={t.big}>{card.word}</div>
          <div className={t.task}>Erkläre es, ohne das Wort zu sagen!</div>
        </div>
      ) : (
        <button className={t.secret} onClick={() => setShown(true)}>
          🤫 Nur wer erklärt: hier tippen
        </button>
      )}
      <div className={t.btns}>
        <button className={t.btn} onClick={() => next(true)}>
          🎉 Erraten!
        </button>
        <button className={`${t.btn} ${t.alt}`} onClick={() => next(false)}>
          ⏭️ Weiter
        </button>
      </div>
    </>
  )
}
