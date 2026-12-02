import { defineGame } from '../types'

export default defineGame({
  id: 'hulahoop',
  title: 'Hula-Hoop-Spiele',
  emoji: '⭕',
  category: 'bewegung',
  minAge: 4,
  minutes: 15,
  items: [],
  tags: ['allein', 'gruppe'],
  place: 'beides',
  order: 880,
  steps: [
    'Lasst einen Hula-Hoop-Reifen um die Hüfte kreisen – zuerst langsam.',
    'Rollt ihn wie ein Rad über den Boden und lauft hinterher.',
    'Legt ihn auf den Boden und springt hinein und hinaus.',
    'Zu zweit: Werft euch den Reifen zu oder springt wie durch ein Seil.',
  ],
  learn: 'Koordination, Rhythmus und Ausdauer.',
})
