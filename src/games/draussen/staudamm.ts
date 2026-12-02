import { defineGame } from '../types'

export default defineGame({
  id: 'staudamm',
  title: 'Staudamm im Bach',
  emoji: '🦫',
  category: 'draussen',
  minAge: 4,
  minutes: 30,
  items: [],
  tags: ['gruppe'],
  seasons: ['sommer'],
  order: 440,
  steps: [
    'Sucht eine flache, ruhige Stelle an einem kleinen Bach.',
    'Baut mit Steinen, Ästen und Schlamm eine Mauer quer durch das Wasser.',
    'Wie hoch staut sich das Wasser? Wo findet es einen Weg vorbei?',
    'Zum Schluss baut ihr den Damm wieder ab, damit der Bach frei fliessen kann.',
  ],
  learn: 'Wasser, Kräfte und Bauen in der Natur erleben.',
  adultNote:
    'Nur an seichten Stellen spielen und Kinder nie unbeaufsichtigt am Wasser lassen.',
})
