import { defineGame } from '../types'

export default defineGame({
  id: 'spinnennetze',
  title: 'Spinnennetz-Suche',
  emoji: '🕸️',
  category: 'draussen',
  minAge: 4,
  minutes: 20,
  items: [],
  tags: ['gruppe', 'leise'],
  seasons: ['herbst'],
  order: 740,
  steps: [
    'Geht an einem nebligen Herbstmorgen hinaus.',
    'Der Tau macht die Spinnennetze sichtbar – sie glitzern in Hecken und Gräsern!',
    'Zählt, wie viele ihr findet. Welche Formen gibt es?',
    'Schaut, ob die Spinne irgendwo wartet – aber nichts kaputt machen.',
  ],
  learn: 'Genaues Hinschauen und Staunen über Tiere.',
})
