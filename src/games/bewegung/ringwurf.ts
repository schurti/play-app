import { defineGame } from '../types'

export default defineGame({
  id: 'ringwurf',
  title: 'Ringwurf',
  emoji: '🎯',
  category: 'bewegung',
  minAge: 3,
  minutes: 15,
  items: ['Teller', 'PET-Flasche', 'Wasser'],
  tags: ['allein', 'gruppe'],
  order: 730,
  steps: [
    'Schneidet aus Papptellern die Mitte heraus: Das sind die Ringe.',
    'Stellt PET-Flaschen mit etwas Wasser als Ziele auf.',
    'Werft die Ringe aus zwei bis drei Schritten Entfernung über die Flaschen.',
    'Jede Flasche zählt Punkte. Die weiteste zählt am meisten.',
  ],
  learn: 'Zielen und Wurfkraft dosieren.',
})
