import { defineGame } from '../types'

export default defineGame({
  id: 'traumfaenger',
  title: 'Traumfänger',
  emoji: '🕸️',
  category: 'basteln',
  minAge: 4,
  minutes: 30,
  items: ['Teller', 'Wolle', 'Schnur'],
  tags: ['allein', 'leise'],
  order: 430,
  steps: [
    'Schneidet die Mitte eines Papptellers aus, sodass ein Ring bleibt. Stecht rundherum Löcher.',
    'Fädelt Wolle kreuz und quer durch die Löcher – wie ein Spinnennetz.',
    'Hängt unten Wollfäden mit Federn oder Perlen an.',
    'Hängt den Traumfänger über das Bett: Er fängt die schlechten Träume.',
  ],
  learn: 'Fädeln, Geduld und ein Ritual für gute Nächte.',
})
