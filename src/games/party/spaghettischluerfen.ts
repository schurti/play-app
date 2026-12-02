import { defineGame } from '../types'

export default defineGame({
  id: 'spaghettischluerfen',
  title: 'Spaghetti-Schlürfen',
  emoji: '🍝',
  category: 'party',
  minAge: 4,
  minutes: 10,
  items: ['Nudeln', 'Teller'],
  tags: ['gruppe'],
  order: 300,
  steps: [
    'Kocht lange Spaghetti und lasst sie etwas abkühlen.',
    'Jeder bekommt eine einzige Spaghetti auf den Teller – Hände auf den Rücken!',
    'Auf „Los!“ schlürft jeder seine Spaghetti ein.',
    'Schwieriger: Zwei Kinder essen eine Spaghetti von beiden Enden.',
  ],
  learn: 'Lippen- und Mundmotorik mit viel Spass.',
})
