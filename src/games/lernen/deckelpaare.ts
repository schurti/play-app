import { defineGame } from '../types'

export default defineGame({
  id: 'deckelpaare',
  title: 'Welcher Deckel passt?',
  emoji: '🫙',
  category: 'lernen',
  minAge: 1,
  maxAge: 3,
  minutes: 10,
  items: ['Verpackungen', 'PET-Flasche'],
  tags: ['allein'],
  order: 920,
  steps: [
    'Sammelt Dosen, Gläser aus Plastik, Flaschen und Schachteln mit ihren Deckeln.',
    'Nehmt alle Deckel ab und legt sie auf einen Haufen.',
    'Das Kind probiert, welcher Deckel auf welches Gefäss passt.',
    'Schrauben, drücken, stecken – jede Art üben!',
  ],
  learn: 'Grössen vergleichen und Feinmotorik der Hände.',
  adultNote:
    'Keine Glasgefässe und keine Deckel, die verschluckt werden können.',
})
