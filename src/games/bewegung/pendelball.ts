import { defineGame } from '../types'

export default defineGame({
  id: 'pendelball',
  title: 'Pendel-Ball',
  emoji: '🎾',
  category: 'bewegung',
  minAge: 3,
  minutes: 10,
  items: ['Ball', 'Socken', 'Schnur'],
  tags: ['allein', 'gruppe'],
  order: 770,
  steps: [
    'Steckt einen weichen Ball in eine alte Strumpfhose oder Socke.',
    'Bindet sie an den Türrahmen, sodass der Ball auf Brusthöhe des Kindes hängt.',
    'Schlagt den Ball mit der Hand, einem Kochlöffel oder einem Buch.',
    'Zu zweit: Spielt ihn hin und her, ohne ihn zu verpassen.',
  ],
  learn: 'Auge-Hand-Koordination und Rhythmus.',
})
