import { defineGame } from '../types'

export default defineGame({
  id: 'ballprellen',
  title: 'Ball prellen',
  emoji: '🏀',
  category: 'bewegung',
  minAge: 4,
  minutes: 10,
  items: ['Ball'],
  tags: ['allein'],
  place: 'beides',
  order: 850,
  steps: [
    'Nehmt einen Ball, der gut springt.',
    'Prellt ihn mit beiden Händen auf den Boden und fangt ihn wieder.',
    'Dann mit einer Hand, mit der anderen Hand, im Gehen.',
    'Zählt: Wie oft hintereinander schafft ihr es? Schreibt den Rekord auf.',
  ],
  learn: 'Ballgefühl und Koordination.',
})
