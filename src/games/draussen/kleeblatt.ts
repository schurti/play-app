import { defineGame } from '../types'

export default defineGame({
  id: 'kleeblatt',
  title: 'Glücks-Klee',
  emoji: '🍀',
  category: 'draussen',
  minAge: 3,
  minutes: 20,
  items: [],
  tags: ['allein', 'gruppe', 'leise'],
  seasons: ['fruehling', 'sommer'],
  order: 620,
  steps: [
    'Sucht eine Wiese mit viel Klee.',
    'Schaut ganz genau: Hat irgendwo ein Kleeblatt vier Blätter statt drei?',
    'Zählt die Blätter laut nach.',
    'Gefunden? Presst es in einem Buch – als Glücksbringer.',
  ],
  learn: 'Genaues Hinschauen und Geduld.',
})
