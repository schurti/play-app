import { defineGame } from '../types'

export default defineGame({
  id: 'webrahmen',
  title: 'Weben auf Karton',
  emoji: '🧵',
  category: 'basteln',
  minAge: 5,
  minutes: 30,
  items: ['Karton', 'Wolle'],
  tags: ['allein', 'leise'],
  order: 450,
  steps: [
    'Schneidet oben und unten in einen Karton kleine Kerben.',
    'Spannt Wolle durch die Kerben von oben nach unten: Das sind die Kettfäden.',
    'Fädelt mit einer dicken Nadel oder einem Stäbchen einen neuen Faden immer über einen Kettfaden und unter den nächsten.',
    'Nach jeder Reihe die Richtung wechseln und mit dem Finger nach unten drücken.',
  ],
  learn: 'Muster, Rhythmus und eine alte Handwerkskunst.',
})
