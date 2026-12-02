import { defineGame } from '../types'

export default defineGame({
  id: 'nim',
  title: 'Wer nimmt das Letzte?',
  emoji: '🫘',
  category: 'knobeln',
  minAge: 5,
  minutes: 10,
  items: ['Bohnen'],
  tags: ['gruppe', 'leise'],
  order: 230,
  steps: [
    'Legt 15 Bohnen in eine Reihe.',
    'Abwechselnd nimmt jeder 1, 2 oder 3 Bohnen weg.',
    'Wer die letzte Bohne nehmen muss, hat verloren.',
    'Spielt viele Runden: Gibt es einen Trick, mit dem man immer gewinnt?',
  ],
  learn: 'Vorausdenken und Strategien entdecken.',
  variants:
    'Der Trick: Lass dem anderen immer 13, 9, 5 und zuletzt 1 Bohne übrig.',
})
