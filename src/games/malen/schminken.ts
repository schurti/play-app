import { defineGame } from '../types'

export default defineGame({
  id: 'schminken',
  title: 'Gesichter schminken',
  emoji: '🐯',
  category: 'malen',
  minAge: 4,
  minutes: 20,
  items: ['Spiegel', 'Pinsel', 'Schwamm'],
  tags: ['gruppe'],
  occasions: ['fasnacht'],
  order: 500,
  steps: [
    'Besorgt Kinderschminke und legt einen Spiegel bereit.',
    'Das Kind wählt ein Tier: Tiger, Katze, Schmetterling, Hund.',
    'Zuerst schminkt ein Erwachsener das Kind – dann darf das Kind einen Erwachsenen schminken!',
    'Spielt danach das Tier, das ihr seid.',
  ],
  learn: 'Gestalten am Gesicht und in Rollen schlüpfen.',
  adultNote:
    'Nur Kinderschminke verwenden und vorher an einer kleinen Hautstelle testen.',
})
