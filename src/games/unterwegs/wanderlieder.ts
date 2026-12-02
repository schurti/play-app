import { defineGame } from '../types'

export default defineGame({
  id: 'wanderlieder',
  title: 'Wander-Lieder',
  emoji: '🥾',
  category: 'unterwegs',
  minAge: 3,
  minutes: 20,
  items: [],
  tags: ['gruppe'],
  order: 340,
  steps: [
    'Müde Beine? Singt beim Gehen Lieder im Marsch-Rhythmus.',
    'Jeder Schritt ist ein Schlag: „Links, zwei, drei, vier!“',
    "Erfindet eigene Wanderverse über den Weg: „Wir laufen auf den Berg hinauf, und oben gibt's ein Znüni drauf!“",
    'Wer schneller singt, muss schneller laufen!',
  ],
  learn: 'Ausdauer beim Wandern und Rhythmus.',
})
