import { defineGame } from '../types'

export default defineGame({
  id: 'singendeglaeser',
  title: 'Singende Gläser',
  emoji: '🥛',
  category: 'musik',
  minAge: 5,
  minutes: 10,
  items: ['Gläser', 'Wasser'],
  tags: ['allein', 'leise'],
  order: 370,
  steps: [
    'Stellt ein dünnes Stielglas auf den Tisch und haltet es am Fuss fest.',
    'Macht einen Finger nass und fahrt gleichmässig und leicht über den Rand.',
    'Nach einigen Runden beginnt das Glas zu singen!',
    'Mit mehr oder weniger Wasser im Glas verändert sich der Ton.',
  ],
  learn: 'Schwingungen und Klang entdecken.',
  adultNote: 'Nur dünne, stabile Gläser verwenden und vorsichtig sein.',
})
