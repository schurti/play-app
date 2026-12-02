import { defineGame } from '../types'

export default defineGame({
  id: 'siegerehrung',
  title: 'Kuscheltier-Siegerehrung',
  emoji: '🥇',
  category: 'lernen',
  minAge: 4,
  minutes: 10,
  items: ['Kuscheltier', 'Kissen'],
  tags: ['gruppe'],
  order: 660,
  steps: [
    'Stellt drei bis fünf Kuscheltiere an eine Startlinie.',
    'Das Kind lässt sie nacheinander ins Ziel „rennen“ und merkt sich die Reihenfolge.',
    'Siegerehrung: Wer ist Erster, Zweiter, Dritter? Baut aus Kissen ein Podest.',
    'Fragt nach: Wer kam direkt nach dem Hasen? Wer war Letzter?',
  ],
  learn: 'Ordnungszahlen: erster, zweiter, dritter, letzter.',
})
