import { defineGame } from '../types'

export default defineGame({
  id: 'rechenmauer',
  title: 'Rechen-Mauer',
  emoji: '🧱',
  category: 'knobeln',
  minAge: 6,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 250,
  steps: [
    'Zeichnet eine Mauer: unten drei Steine, darüber zwei, ganz oben einer.',
    'Regel: Jeder Stein ist die Summe der zwei Steine darunter.',
    'Schreibt unten Zahlen hinein, das Kind rechnet nach oben.',
    'Schwieriger: Gebt die oberste Zahl vor und lasst unten eine Lücke.',
  ],
  learn: 'Addieren und rückwärts denken.',
})
