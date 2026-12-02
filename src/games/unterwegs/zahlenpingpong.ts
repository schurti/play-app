import { defineGame } from '../types'

export default defineGame({
  id: 'zahlenpingpong',
  title: 'Zahlen-Ping-Pong mit Bum',
  emoji: '🔢',
  category: 'unterwegs',
  minAge: 6,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 280,
  steps: [
    'Zählt abwechselnd: Eins, zwei, drei …',
    'Bei jeder Zahl aus dem Dreier-Einmaleins sagt man statt der Zahl „Bum!“: eins, zwei, Bum, vier, fünf, Bum …',
    'Wer einen Fehler macht, beginnt wieder bei eins.',
    'Bis wohin schafft ihr es? Später auch mit der Vierer-Reihe.',
  ],
  learn: 'Zählen, Rechnen und Konzentration.',
  variants: 'Leichter: Bei allen Zahlen mit einer 5 „Bum!“ sagen.',
})
