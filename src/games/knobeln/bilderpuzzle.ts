import { defineGame } from '../types'

export default defineGame({
  id: 'bilderpuzzle',
  title: 'Bilder-Puzzle',
  emoji: '🧩',
  category: 'knobeln',
  minAge: 2,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 490,
  steps: [
    'Wählt oben das Alter. Die Puzzles passen sich danach von selbst an.',
    'Tippt ein Teil an und dann seinen Platz, oder zieht es mit dem Finger hin.',
    'Die Kleinsten puzzeln 2 bis 4 Teile mit Vorlage, mit 5 Jahren sind es 9 Teile.',
    'Ab 6 Jahren gibt es 12 Teile ohne Vorlage und ein Schiebe-Puzzle.',
  ],
  learn: 'Teile und Ganzes erkennen, räumlich denken und dranbleiben.',
  adultNote:
    'Ein Spiel am Bildschirm: Danach bastelt ihr ein echtes Puzzle aus Karton.',
  tool: 'puzzle',
  realGame: 'puzzle',
})
