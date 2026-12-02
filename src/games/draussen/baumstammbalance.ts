import { defineGame } from '../types'

export default defineGame({
  id: 'baumstammbalance',
  title: 'Balancieren im Wald',
  emoji: '🌲',
  category: 'draussen',
  minAge: 3,
  minutes: 15,
  items: [],
  tags: ['allein', 'gruppe'],
  order: 770,
  steps: [
    'Sucht einen umgefallenen Baumstamm oder eine niedrige Mauer.',
    'Balanciert vorwärts, rückwärts und seitwärts darüber.',
    'Schwieriger: einen Zapfen auf der Hand tragen oder in der Mitte eine Drehung machen.',
    'Zu zweit: Begegnet euch in der Mitte und versucht, aneinander vorbeizukommen.',
  ],
  learn: 'Gleichgewicht und Körperbeherrschung.',
})
