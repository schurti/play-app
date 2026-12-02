import { defineGame } from '../types'

export default defineGame({
  id: 'kreidelabyrinth',
  title: 'Riesen-Kreide-Labyrinth',
  emoji: '🌀',
  category: 'draussen',
  minAge: 4,
  minutes: 25,
  items: ['Kreide'],
  tags: ['gruppe'],
  order: 520,
  steps: [
    'Zeichnet auf einem grossen Platz ein Labyrinth mit vielen Sackgassen.',
    'Die Wege müssen breit genug sein, damit man darin gehen kann.',
    'Die anderen versuchen, vom Eingang bis zur Mitte zu kommen – ohne über Linien zu treten.',
    'Dann zeichnet jemand anders das nächste Labyrinth.',
  ],
  learn: 'Räumliches Denken und Planen in Lebensgrösse.',
})
