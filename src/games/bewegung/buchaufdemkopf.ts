import { defineGame } from '../types'

export default defineGame({
  id: 'buchaufdemkopf',
  title: 'Königlicher Gang',
  emoji: '👑',
  category: 'bewegung',
  minAge: 4,
  minutes: 10,
  items: ['Bücher'],
  tags: ['allein', 'gruppe'],
  order: 490,
  steps: [
    'Jeder legt sich ein leichtes Buch oder ein gefaltetes Tuch auf den Kopf.',
    'Geht wie ein König oder eine Königin durch das Zimmer – ohne das Buch festzuhalten!',
    'Schwieriger: über ein Kissen steigen, sich drehen, in die Knie gehen und wieder aufstehen.',
    'Wem fällt das Buch zuletzt herunter?',
  ],
  learn: 'Körperhaltung, Gleichgewicht und Konzentration.',
})
