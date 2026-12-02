import { defineGame } from '../types'

export default defineGame({
  id: 'wasserballon',
  title: 'Wasserballon-Fangen',
  emoji: '🎈',
  category: 'wasser',
  minAge: 4,
  minutes: 20,
  items: ['Ballon', 'Wasser', 'Eimer'],
  tags: ['gruppe'],
  place: 'draussen',
  seasons: ['sommer'],
  order: 220,
  steps: [
    'Füllt kleine Ballone mit Wasser und knotet sie zu.',
    'Stellt euch zu zweit gegenüber und werft einen Ballon hin und her.',
    'Nach jedem gefangenen Wurf geht jeder einen Schritt zurück.',
    'Platsch! Wer zuletzt einen ganzen Ballon hat, gewinnt.',
  ],
  learn: 'Fangen mit weichen Händen und Wurfkraft dosieren.',
  adultNote:
    'Alle Ballonreste einsammeln – sie sind gefährlich für Tiere und kleine Kinder.',
})
