import { defineGame } from '../types'

export default defineGame({
  id: 'puzzleteams',
  title: 'Puzzle-Team',
  emoji: '🧩',
  category: 'geschwister',
  minAge: 3,
  minutes: 20,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 240,
  steps: [
    'Teilt die Teile eines Puzzles zwischen den Geschwistern auf.',
    'Jeder darf nur seine eigenen Teile legen.',
    'Um weiterzukommen, müssen sie sich absprechen: „Hast du ein Teil mit rotem Dach?“',
    'Gemeinsam fertig? Macht ein Foto mit dem Puzzle!',
  ],
  learn: 'Teilen, Absprechen und Kooperation.',
})
