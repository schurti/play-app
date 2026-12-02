import { defineGame } from '../types'

export default defineGame({
  id: 'huckepack',
  title: 'Huckepack-Rennen',
  emoji: '🐎',
  category: 'bewegung',
  minAge: 4,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 670,
  steps: [
    'Erwachsene nehmen ein Kind huckepack.',
    'Lauft als Pferde und Reiter einen Parcours ab: um den Tisch, durch den Flur, zurück.',
    'Der Reiter gibt die Richtung an: Ziehen am rechten Ärmel heisst rechts.',
    'Für ältere Kinder: Das Kind trägt ein Kuscheltier huckepack.',
  ],
  learn: 'Vertrauen, Gleichgewicht und Spass zusammen.',
})
