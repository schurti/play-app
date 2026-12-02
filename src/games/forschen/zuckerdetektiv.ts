import { defineGame } from '../types'

export default defineGame({
  id: 'zuckerdetektiv',
  title: 'Zucker-Detektiv',
  emoji: '🍬',
  category: 'forschen',
  minAge: 5,
  minutes: 20,
  items: ['Teller', 'Verpackungen'],
  tags: ['gruppe'],
  order: 680,
  steps: [
    'Sucht Getränke und Lebensmittel: Sirup, Ice Tea, Joghurt, Ketchup, Müesli.',
    'Lest auf der Packung, wie viel Zucker drin ist. Ein Würfelzucker sind etwa 3 Gramm.',
    'Legt neben jedes Produkt so viele Würfelzucker, wie darin stecken.',
    'Staunt – und überlegt, was gute Durstlöscher sind.',
  ],
  learn: 'Bewusst essen und Zahlen auf Packungen verstehen.',
})
