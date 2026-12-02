import { defineGame } from '../types'

export default defineGame({
  id: 'laubrechen',
  title: 'Laub rechen',
  emoji: '🍂',
  category: 'haushalt',
  minAge: 3,
  minutes: 30,
  items: ['Eimer'],
  tags: ['gruppe'],
  place: 'draussen',
  seasons: ['herbst'],
  order: 270,
  steps: [
    'Gebt dem Kind einen kleinen Rechen.',
    'Recht zusammen das Laub zu grossen Haufen.',
    'Füllt es in Eimer oder Säcke und bringt es zum Kompost oder unter die Hecke für die Igel.',
    'Und als Belohnung: einmal in den Haufen springen!',
  ],
  learn: 'Mithelfen im Garten und Natur im Herbst erleben.',
})
