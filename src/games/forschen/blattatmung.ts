import { defineGame } from '../types'

export default defineGame({
  id: 'blattatmung',
  title: 'Atmende Blätter',
  emoji: '🌿',
  category: 'forschen',
  minAge: 5,
  minutes: 30,
  items: ['Schüssel', 'Wasser', 'Lupe'],
  tags: ['allein', 'leise'],
  place: 'beides',
  seasons: ['sommer'],
  order: 700,
  steps: [
    'Pflückt ein frisches grünes Blatt.',
    'Legt es in eine Schüssel mit Wasser und beschwert es mit einem kleinen Stein.',
    'Stellt die Schüssel in die Sonne und wartet.',
    'Schaut mit der Lupe: Am Blatt bilden sich winzige Bläschen – das Blatt gibt Sauerstoff ab.',
  ],
  learn: 'Pflanzen und Photosynthese entdecken.',
})
