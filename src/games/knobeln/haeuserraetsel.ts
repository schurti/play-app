import { defineGame } from '../types'

export default defineGame({
  id: 'haeuserraetsel',
  title: 'Häuser-Rätsel',
  emoji: '🏠',
  category: 'knobeln',
  minAge: 5,
  minutes: 15,
  items: ['Papier', 'Stifte', 'Kuscheltier'],
  tags: ['allein', 'gruppe'],
  order: 240,
  steps: [
    'Malt drei Häuser nebeneinander: ein rotes, ein blaues, ein gelbes.',
    'Drei Kuscheltiere sollen einziehen. Ihr gebt Hinweise: „Der Bär wohnt nicht im roten Haus.“ „Der Hase wohnt neben dem Bären.“ „Die Katze wohnt ganz links.“',
    'Das Kind setzt die Tiere so lange um, bis alle Hinweise stimmen.',
    'Dann erfindet das Kind ein Häuser-Rätsel.',
  ],
  learn: 'Mehrere Hinweise kombinieren und logisch schliessen.',
})
