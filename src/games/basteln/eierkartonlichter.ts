import { defineGame } from '../types'

export default defineGame({
  id: 'eierkartonlichter',
  title: 'Eierkarton-Lichterkette',
  emoji: '💡',
  category: 'basteln',
  minAge: 4,
  minutes: 30,
  items: ['Eierkarton', 'Farbe', 'Pinsel'],
  tags: ['gruppe'],
  seasons: ['winter'],
  order: 710,
  steps: [
    'Schneidet die Mulden aus einem Eierkarton und schneidet die Ränder zu Blütenblättern.',
    'Bemalt sie in leuchtenden Farben.',
    'Stecht in jede Blüte ein kleines Loch.',
    'Steckt die Lämpchen einer LED-Lichterkette hindurch. Am Abend leuchtet es bunt!',
  ],
  learn: 'Upcycling und gemütliches Licht gestalten.',
})
