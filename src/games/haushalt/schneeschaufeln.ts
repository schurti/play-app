import { defineGame } from '../types'

export default defineGame({
  id: 'schneeschaufeln',
  title: 'Schnee schaufeln',
  emoji: '❄️',
  category: 'haushalt',
  minAge: 3,
  minutes: 30,
  items: [],
  tags: ['gruppe'],
  place: 'draussen',
  seasons: ['winter'],
  order: 280,
  steps: [
    'Zieht euch warm an und nehmt eine Kinderschaufel.',
    'Räumt zusammen den Weg zur Haustür oder zum Velo frei.',
    'Wohin mit dem Schnee? Baut daraus gleich eine Mauer oder einen Schneemann.',
    'Danach gibt es eine heisse Schokolade.',
  ],
  learn: 'Kraft, Ausdauer und Mithelfen im Winter.',
})
