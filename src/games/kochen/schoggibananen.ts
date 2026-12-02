import { defineGame } from '../types'

export default defineGame({
  id: 'schoggibananen',
  title: 'Schoggi-Bananen',
  emoji: '🍫',
  category: 'kochen',
  minAge: 3,
  minutes: 20,
  items: ['Obst', 'Teller', 'Backpapier'],
  tags: ['gruppe'],
  order: 250,
  steps: [
    'Schält Bananen und schneidet sie in Hälften. Steckt einen Holzstab hinein.',
    'Schmelzt Schokolade im Wasserbad.',
    'Das Kind taucht die Bananen ein und rollt sie in Streuseln oder gehackten Nüssen.',
    'Auf Backpapier legen und im Tiefkühler fest werden lassen.',
  ],
  learn: 'Verzieren, Geduld und einfaches Dessert machen.',
  adultNote: 'Schneiden und Wasserbad übernimmt ein Erwachsener.',
})
