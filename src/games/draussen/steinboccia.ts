import { defineGame } from '../types'

export default defineGame({
  id: 'steinboccia',
  title: 'Stein-Boccia',
  emoji: '🪨',
  category: 'draussen',
  minAge: 4,
  minutes: 15,
  items: [],
  tags: ['gruppe'],
  order: 760,
  steps: [
    'Jeder sucht drei Steine, die sich gut erkennen lassen. Ein kleiner heller Stein ist das Ziel.',
    'Werft das Ziel ein paar Schritte weit.',
    'Abwechselnd werft oder rollt jeder seine Steine so nahe wie möglich an das Ziel.',
    'Wessen Stein liegt am nächsten? Ihr dürft auch andere Steine wegschiessen.',
  ],
  learn: 'Zielen, Kraft dosieren und Abschätzen.',
})
