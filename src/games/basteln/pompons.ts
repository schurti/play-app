import { defineGame } from '../types'

export default defineGame({
  id: 'pompons',
  title: 'Woll-Pompons',
  emoji: '🧶',
  category: 'basteln',
  minAge: 5,
  minutes: 30,
  items: ['Wolle', 'Karton'],
  tags: ['allein', 'leise'],
  order: 440,
  steps: [
    'Schneidet zwei gleiche Kartonringe aus (wie Donuts).',
    'Legt sie aufeinander und wickelt Wolle durch das Loch rundherum, bis es fast voll ist.',
    'Schneidet die Wolle am Rand zwischen den Kartonringen auf.',
    'Bindet zwischen den Ringen einen Faden fest, entfernt den Karton – fertig ist der Pompon! Daraus werden Küken, Mützen oder Raupen.',
  ],
  learn: 'Feinmotorik und Ausdauer beim Wickeln.',
})
