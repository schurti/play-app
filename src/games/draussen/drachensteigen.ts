import { defineGame } from '../types'

export default defineGame({
  id: 'drachensteigen',
  title: 'Drachen steigen lassen',
  emoji: '🪁',
  category: 'draussen',
  minAge: 4,
  minutes: 30,
  items: [],
  tags: ['gruppe'],
  seasons: ['herbst'],
  order: 470,
  steps: [
    'Wartet auf einen windigen Herbsttag und geht auf eine grosse, freie Wiese ohne Stromleitungen.',
    'Eine Person hält den Drachen hoch, die andere läuft mit der Schnur gegen den Wind.',
    'Loslassen! Gebt langsam mehr Schnur, wenn der Drache steigt.',
    'Wer hält ihn am längsten in der Luft?',
  ],
  learn: 'Wind, Kräfte und Geschicklichkeit erleben.',
})
