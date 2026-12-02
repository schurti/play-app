import { defineGame } from '../types'

export default defineGame({
  id: 'fadenspiel',
  title: 'Fadenspiel',
  emoji: '🧶',
  category: 'ruhe',
  minAge: 5,
  minutes: 15,
  items: ['Wolle'],
  tags: ['gruppe', 'leise'],
  order: 480,
  steps: [
    'Knotet ein Stück Wolle (etwa so lang wie ein Arm) zu einem Ring.',
    'Spannt ihn um eure Hände und zeigt die erste Figur: die Wiege.',
    'Das Kind nimmt die Fäden an den Kreuzungen ab – es entsteht eine neue Figur.',
    'Abwechselnd abnehmen: Welche Figuren findet ihr?',
  ],
  learn: 'Fingerfertigkeit, Geduld und Zusammenspiel.',
})
