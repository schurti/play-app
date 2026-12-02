import { defineGame } from '../types'

export default defineGame({
  id: 'wasfehltbild',
  title: 'Was fehlt im Bild?',
  emoji: '🚲',
  category: 'papier',
  minAge: 4,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe', 'leise'],
  order: 530,
  steps: [
    'Zeichnet Dinge, bei denen etwas Wichtiges fehlt: ein Velo ohne Pedale, ein Gesicht ohne Nase, eine Katze ohne Schwanz.',
    'Das Kind findet heraus, was fehlt, und malt es dazu.',
    'Dann zeichnet das Kind ein unvollständiges Bild für euch.',
    'Wer erkennt den Fehler am schnellsten?',
  ],
  learn: 'Genaues Wissen über Dinge und Details.',
})
