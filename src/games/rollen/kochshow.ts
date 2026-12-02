import { defineGame } from '../types'

export default defineGame({
  id: 'kochshow',
  title: 'Koch-Show',
  emoji: '👨‍🍳',
  category: 'rollen',
  minAge: 5,
  minutes: 30,
  items: ['Schüssel', 'Löffel', 'Obst', 'Handy'],
  tags: ['gruppe'],
  order: 390,
  steps: [
    'Das Kind ist Fernsehkoch und präsentiert ein einfaches Rezept: Fruchtsalat oder Brot mit Aufstrich.',
    'Es erklärt jeden Schritt in die Kamera: „Zuerst nehmen wir …“',
    'Ein Erwachsener filmt und stellt Zuschauer-Fragen.',
    'Am Schluss probiert die Jury und vergibt Sterne.',
  ],
  learn: 'Abläufe erklären und vor der Kamera sprechen.',
})
