import { defineGame } from '../types'

export default defineGame({
  id: 'wildpark',
  title: 'Wildpark-Rallye',
  emoji: '🦌',
  category: 'draussen',
  minAge: 4,
  minutes: 90,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 790,
  steps: [
    'Besucht einen Wildpark oder Tierpark in der Nähe.',
    'Malt vorher eine Liste mit Tieren, die es dort gibt: Hirsch, Steinbock, Murmeltier, Luchs.',
    'Unterwegs hakt das Kind jedes Tier ab und beobachtet: Was frisst es? Schläft es?',
    'Zu Hause malt ihr ein Bild vom Lieblingstier.',
  ],
  learn: 'Einheimische Tiere kennen und beobachten.',
})
