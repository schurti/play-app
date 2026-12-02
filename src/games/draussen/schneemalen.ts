import { defineGame } from '../types'

export default defineGame({
  id: 'schneemalen',
  title: 'Schnee bemalen',
  emoji: '❄️',
  category: 'draussen',
  minAge: 3,
  minutes: 20,
  items: ['PET-Flasche', 'Wasser', 'Farbe'],
  tags: ['gruppe'],
  seasons: ['winter'],
  order: 550,
  steps: [
    'Füllt Sprühflaschen oder PET-Flaschen mit einem Loch im Deckel mit Wasser und Lebensmittelfarbe.',
    'Draussen bemalt ihr frischen Schnee: Bilder, Muster, ein Regenbogen.',
    'Malt Ziele in den Schnee und spritzt darauf.',
    'Wie sieht der Schnee aus, wenn sich Farben mischen?',
  ],
  learn: 'Farben mischen und den Winter bunt gestalten.',
})
