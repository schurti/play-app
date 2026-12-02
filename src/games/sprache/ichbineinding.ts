import { defineGame } from '../types'

export default defineGame({
  id: 'ichbineinding',
  title: 'Ich bin ein Schuh',
  emoji: '👟',
  category: 'sprache',
  minAge: 5,
  minutes: 10,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 350,
  steps: [
    'Wählt einen Gegenstand im Raum: einen Schuh, einen Löffel, eine Lampe.',
    'Das Kind erzählt aus der Sicht des Gegenstands: „Ich bin ein Schuh. Heute bin ich durch eine Pfütze gelaufen …“',
    'Die anderen dürfen Fragen stellen: „Was magst du nicht?“',
    'Dann ist das nächste Ding dran.',
  ],
  learn: 'Perspektive wechseln und frei erzählen.',
})
