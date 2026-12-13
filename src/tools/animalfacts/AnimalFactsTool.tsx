import { useEffect, useState } from 'react'
import Art from '../../components/Art'
import { speak, stopSpeech, tone } from '../../lib/audio'
import { shuffle } from '../../lib/random'
import LevelPicker from '../LevelPicker'
import t from '../tool.module.css'
import s from './animalfacts.module.css'
import { FACT_ANIMALS, type AnimalLevel, type FactAnimal } from './facts'

type Level = AnimalLevel | 'alle'

const LEVELS: readonly (readonly [Level, string, string])[] = [
  ['leicht', '🐣 Bekannte Tiere', 'Tiere, die schon Kleine kennen'],
  ['schwer', '🦉 Für Profis', 'Seltene Tiere und knifflige Fakten'],
  ['alle', '🌍 Alle Tiere', 'Bunt gemischt'],
]

const HINTS = 5

interface Deck {
  level: Level
  cards: FactAnimal[]
  pos: number
}

const newDeck = (level: Level): Deck => ({
  level,
  cards: shuffle(
    level === 'alle'
      ? FACT_ANIMALS
      : FACT_ANIMALS.filter((a) => a.level === level),
  ),
  pos: 0,
})

/** Wer nach n Hinweisen errät, bekommt 6 − n Sterne. */
const stars = (hints: number) => '⭐'.repeat(HINTS + 1 - hints)

/**
 * Tier-Detektiv: Hinweise einzeln aufdecken, vom kniffligsten zum
 * offensichtlichsten. Gemischter Stapel ohne Wiederholung.
 */
export default function AnimalFactsTool() {
  const [deck, setDeck] = useState(() => newDeck('leicht'))
  const [hints, setHints] = useState(1)
  const [solved, setSolved] = useState(false)
  const animal = deck.cards[deck.pos]

  useEffect(() => stopSpeech, [])

  const restart = (d: Deck) => {
    stopSpeech()
    setDeck(d)
    setHints(1)
    setSolved(false)
  }

  const next = () => {
    tone(880, 0.08)
    restart(
      deck.pos + 1 < deck.cards.length
        ? { ...deck, pos: deck.pos + 1 }
        : newDeck(deck.level),
    )
  }

  const more = () => {
    tone(660, 0.06)
    setHints((h) => Math.min(h + 1, HINTS))
  }

  const reveal = () => {
    tone(988, 0.12)
    stopSpeech()
    setSolved(true)
  }

  const shown = solved ? animal.facts : animal.facts.slice(0, hints)

  return (
    <>
      <LevelPicker
        labels={LEVELS.map(([, label]) => label)}
        active={LEVELS.findIndex(([level]) => level === deck.level)}
        note={LEVELS.find(([level]) => level === deck.level)?.[2]}
        onPick={(i) => restart(newDeck(LEVELS[i][0]))}
      />

      {solved ? (
        <div className={t.card}>
          <div className={t.kind}>{animal.group}</div>
          {animal.emoji && (
            <div className={t.huge}>
              <Art emoji={animal.emoji} size={96} />
            </div>
          )}
          <div className={t.big}>{animal.name}</div>
        </div>
      ) : (
        <div className={t.card}>
          <div className={t.kind}>
            Hinweis {hints} von {HINTS}
          </div>
          <div className={t.task}>
            Wer jetzt richtig rät, bekommt{' '}
            <span aria-label={`${HINTS + 1 - hints} Sterne`}>
              {stars(hints)}
            </span>
          </div>
        </div>
      )}

      <ol className={s.facts}>
        {shown.map((fact, i) => (
          <li
            key={fact}
            className={!solved && i === hints - 1 ? s.current : undefined}
          >
            <span className={s.num} aria-hidden="true">
              {i + 1}
            </span>
            <span>{fact}</span>
          </li>
        ))}
      </ol>

      <div className={t.btns}>
        {solved ? (
          <button className={t.btn} onClick={next}>
            🔄 Nächstes Tier
          </button>
        ) : (
          <>
            {hints < HINTS && (
              <button className={t.btn} onClick={more}>
                💡 Nächster Hinweis
              </button>
            )}
            <button
              className={`${t.btn} ${t.alt}`}
              onClick={() => speak(animal.facts[hints - 1])}
            >
              🔊 Vorlesen
            </button>
            <button className={`${t.btn} ${t.alt}`} onClick={reveal}>
              🙈 Auflösen
            </button>
          </>
        )}
      </div>
    </>
  )
}
