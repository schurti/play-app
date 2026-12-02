import { defineGame } from '../types'

export default defineGame({
  id: 'zehnerbuendel',
  title: 'Zehner-Bündel',
  emoji: '🥢',
  category: 'lernen',
  minAge: 6,
  minutes: 15,
  items: ['Strohhalme', 'Gummibänder'],
  tags: ['allein', 'leise'],
  order: 810,
  steps: [
    'Zählt einen grossen Haufen Strohhalme (oder Zahnstocher, Wattestäbchen).',
    'Immer 10 Stück bindet ihr mit einem Gummiband zu einem Bündel.',
    'Am Schluss: Wie viele Bündel? Wie viele einzelne? Das ist die Zahl! 3 Bündel und 4 einzelne sind 34.',
    'Rückwärts: Legt die Zahl 52 mit Bündeln.',
  ],
  learn: 'Zehner und Einer verstehen.',
})
