import { defineGame } from '../types'

export default defineGame({
  id: 'zahlentuerme',
  title: 'Zahlen-Türme',
  emoji: '🏙️',
  category: 'bauen',
  minAge: 3,
  minutes: 15,
  items: ['Duplo', 'Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 260,
  steps: [
    'Schreibt die Zahlen 1 bis 10 auf Zettel und legt sie in eine Reihe.',
    'Das Kind baut auf jeden Zettel einen Turm mit so vielen Steinen, wie die Zahl sagt.',
    'Es entsteht eine Treppe! Wie viel höher ist jeder Turm als der vorherige?',
    'Mischt die Zettel und baut neu.',
  ],
  learn: 'Zahlen und Mengen verbinden, Treppen-Muster sehen.',
})
