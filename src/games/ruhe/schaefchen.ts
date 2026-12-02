import { defineGame } from '../types'

export default defineGame({
  id: 'schaefchen',
  title: 'Schäfchen zählen',
  emoji: '🐑',
  category: 'ruhe',
  minAge: 3,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 390,
  steps: [
    'Das Kind liegt im Bett und schliesst die Augen.',
    'Ihr erzählt leise: Auf einer Wiese steht ein Zaun. Ein Schäfchen nach dem anderen springt darüber.',
    'Das Kind zählt die Schäfchen in Gedanken. Welche Farbe hat das nächste? Hat eines einen Hut?',
    'Die Schäfchen springen immer langsamer …',
  ],
  learn: 'Einschlafen mit ruhigen Bildern und Zählen.',
})
