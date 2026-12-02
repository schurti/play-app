import { defineGame } from '../types'

export default defineGame({
  id: 'formenroboter',
  title: 'Formen-Roboter',
  emoji: '🤖',
  category: 'lernen',
  minAge: 4,
  minutes: 20,
  items: ['Papier', 'Stifte', 'Leim'],
  tags: ['allein', 'leise'],
  order: 950,
  steps: [
    'Schneidet aus farbigem Papier Kreise, Quadrate, Dreiecke und Rechtecke aus.',
    'Das Kind legt daraus einen Roboter und klebt ihn auf.',
    'Zählt danach: Wie viele Dreiecke hat dein Roboter? Wie viele Kreise?',
    'Schreibt die Zahlen neben den Roboter.',
  ],
  learn: 'Formen erkennen und zählen.',
})
