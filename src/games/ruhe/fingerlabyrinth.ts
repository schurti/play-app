import { defineGame } from '../types'

export default defineGame({
  id: 'fingerlabyrinth',
  title: 'Finger-Labyrinth',
  emoji: '🌀',
  category: 'ruhe',
  minAge: 4,
  minutes: 10,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 500,
  steps: [
    'Zeichnet eine grosse Spirale oder ein Labyrinth auf ein Blatt.',
    'Das Kind fährt mit dem Finger ganz langsam den Weg nach innen.',
    'Bei jedem Schritt atmet es ruhig ein oder aus.',
    'In der Mitte angekommen, kurz ausruhen – dann langsam wieder hinaus.',
  ],
  learn: 'Mit dem Finger zur Ruhe kommen.',
})
