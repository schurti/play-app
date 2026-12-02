import { defineGame } from '../types'

export default defineGame({
  id: 'kinderromme',
  title: 'Kinder-Rommé',
  emoji: '🀄',
  category: 'karten',
  minAge: 6,
  minutes: 25,
  items: ['Spielkarten'],
  tags: ['gruppe'],
  order: 220,
  steps: [
    'Jeder bekommt 7 Karten, der Rest ist der Stapel.',
    'Ziel: Gruppen bilden – drei gleiche Zahlen (drei Siebner) oder drei Karten in einer Reihe der gleichen Farbe (4, 5, 6 Herz).',
    'Wer dran ist, nimmt eine Karte vom Stapel oder die oberste abgelegte und legt danach eine ab.',
    'Wer alle Karten in Gruppen auslegen kann, gewinnt.',
  ],
  learn: 'Ordnen, Reihen erkennen und planen.',
})
