import { defineGame } from '../types'

export default defineGame({
  id: 'nichtlachen',
  title: 'Ernst bleiben!',
  emoji: '😬',
  category: 'party',
  minAge: 4,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 320,
  steps: [
    'Zwei sitzen sich gegenüber und schauen sich in die Augen.',
    'Wer zuerst lacht oder lächelt, hat verloren.',
    'Die Zuschauer dürfen Witze erzählen und Grimassen schneiden – aber nicht berühren.',
    'Der Gewinner tritt gegen den Nächsten an.',
  ],
  learn: 'Selbstbeherrschung – und viel Lachen.',
})
