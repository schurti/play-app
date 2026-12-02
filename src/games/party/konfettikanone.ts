import { defineGame } from '../types'

export default defineGame({
  id: 'konfettikanone',
  title: 'Konfetti-Kanone',
  emoji: '🎊',
  category: 'party',
  minAge: 4,
  minutes: 20,
  items: ['Becher', 'Ballon', 'Klebeband', 'Papier'],
  tags: ['gruppe'],
  occasions: ['silvester', 'fasnacht'],
  order: 380,
  steps: [
    'Schneidet den Boden eines Plastikbechers ab.',
    'Schneidet den Hals eines Ballons ab, verknotet das Ende und stülpt ihn über den Becherboden. Mit Klebeband festmachen.',
    'Füllt Papierschnipsel oder Konfetti in den Becher.',
    'Zieht am Knoten und lasst los: Puff – Konfetti-Regen!',
  ],
  learn: 'Basteln und Kraft der Spannung erleben.',
})
