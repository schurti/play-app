import { defineGame } from '../types'

export default defineGame({
  id: 'abpausen',
  title: 'Abpausen am Fenster',
  emoji: '🪟',
  category: 'malen',
  minAge: 4,
  minutes: 15,
  items: ['Papier', 'Stifte', 'Klebeband', 'Bücher'],
  tags: ['allein', 'leise'],
  order: 480,
  steps: [
    'Sucht ein Bild in einem alten Heft oder Malbuch.',
    'Klebt es an eine Fensterscheibe und darüber ein leeres Blatt.',
    'Das Licht scheint durch: Das Kind fährt die Linien nach.',
    'Danach malt es das Bild nach eigenen Ideen aus.',
  ],
  learn: 'Linien sicher führen und Formen nachzeichnen.',
})
