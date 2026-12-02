import { defineGame } from '../types'

export default defineGame({
  id: 'wiewaechst',
  title: 'Wie wächst das?',
  emoji: '🐛',
  category: 'lernen',
  minAge: 4,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 830,
  steps: [
    'Wählt ein Lebewesen: Schmetterling, Frosch, Huhn oder Bohne.',
    'Malt die Stationen auf einzelne Zettel: Ei, Raupe, Puppe, Schmetterling.',
    'Mischt die Zettel. Das Kind legt sie in die richtige Reihenfolge, gerne im Kreis.',
    'Erzählt dazu: Was passiert zwischen den Bildern?',
  ],
  learn: 'Lebenszyklen und Reihenfolgen verstehen.',
})
