import { defineGame } from '../types'

export default defineGame({
  id: 'limbo',
  title: 'Limbo',
  emoji: '🎵',
  category: 'bewegung',
  minAge: 4,
  minutes: 10,
  items: ['Schnur'],
  tags: ['gruppe'],
  order: 580,
  steps: [
    'Zwei Personen halten eine Schnur oder einen Besenstiel waagrecht.',
    'Mit Musik geht jedes Kind rückwärts gebeugt darunter durch – ohne die Hände am Boden!',
    'Nach jeder Runde kommt die Schnur etwas tiefer.',
    'Wer berührt, darf die Schnur halten.',
  ],
  learn: 'Beweglichkeit, Gleichgewicht und Körperspannung.',
})
