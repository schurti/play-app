import { defineGame } from '../types'

export default defineGame({
  id: 'buechsenwerfen',
  title: 'Büchsenwerfen',
  emoji: '🥫',
  category: 'party',
  minAge: 3,
  minutes: 15,
  items: ['Verpackungen', 'Socken', 'Ball'],
  tags: ['gruppe'],
  place: 'beides',
  order: 220,
  steps: [
    'Sammelt leere Konservendosen oder Joghurtbecher und klebt die Ränder ab.',
    'Stapelt sie zu einer Pyramide auf einen Tisch oder eine Kiste.',
    'Werft aus drei Schritten Entfernung mit zusammengerollten Socken oder einem weichen Ball.',
    'Wie viele Würfe braucht ihr, bis alle Büchsen unten sind?',
  ],
  learn: 'Zielen, Wurfkraft und Zählen.',
})
