import { defineGame } from '../types'

export default defineGame({
  id: 'kaenguru',
  title: 'Känguru-Rennen',
  emoji: '🦘',
  category: 'bewegung',
  minAge: 4,
  minutes: 10,
  items: ['Ball', 'Ballon'],
  tags: ['gruppe'],
  order: 650,
  steps: [
    'Jedes Kind klemmt einen Ball oder Ballon zwischen die Knie.',
    'Auf Kommando hüpfen alle wie Kängurus zum Ziel und zurück.',
    'Fällt der Ball heraus, muss man an dieser Stelle wieder einklemmen.',
    'Als Staffel: Den Ball nur mit den Knien übergeben.',
  ],
  learn: 'Sprungkraft und Körperspannung.',
})
