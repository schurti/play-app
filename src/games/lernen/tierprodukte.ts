import { defineGame } from '../types'

export default defineGame({
  id: 'tierprodukte',
  title: 'Was gibt uns die Kuh?',
  emoji: '🐄',
  category: 'lernen',
  minAge: 3,
  minutes: 15,
  items: ['Ei', 'Wolle', 'Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 1060,
  steps: [
    'Malt einige Bauernhoftiere auf Zettel: Kuh, Huhn, Schaf, Biene, Schwein.',
    'Sucht in der Küche und im Schrank Dinge, die von Tieren kommen: Milch, Käse, Eier, Wolle, Honig.',
    'Das Kind legt jedes Ding zum richtigen Tier.',
    'Was kommt nicht von Tieren? Sortiert es aus.',
  ],
  learn: 'Herkunft von Lebensmitteln und Materialien verstehen.',
})
