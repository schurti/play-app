import { defineGame } from '../types'

export default defineGame({
  id: 'analogien',
  title: 'Vogel – Nest, Biene – ?',
  emoji: '🐝',
  category: 'knobeln',
  minAge: 5,
  minutes: 10,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 340,
  steps: [
    'Ihr sagt ein Paar und den Anfang eines zweiten: „Der Vogel wohnt im Nest. Die Biene wohnt im …?“',
    'Das Kind findet das fehlende Wort: „Bienenstock!“',
    'Weitere: Hand – Handschuh, Fuss – ? Tag – Sonne, Nacht – ? Kuh – Kalb, Hund – ?',
    'Dann erfindet das Kind Rätsel.',
  ],
  learn: 'Beziehungen zwischen Begriffen erkennen.',
})
