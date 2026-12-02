import { defineGame } from '../types'

export default defineGame({
  id: 'sanduhr',
  title: 'Sanduhr bauen',
  emoji: '🏜️',
  category: 'forschen',
  minAge: 5,
  minutes: 30,
  items: ['PET-Flasche', 'Klebeband', 'Karton', 'Salz'],
  tags: ['allein'],
  order: 730,
  steps: [
    'Nehmt zwei gleiche kleine PET-Flaschen.',
    'Füllt eine mit trockenem Sand oder Salz.',
    'Klebt zwischen die Öffnungen ein Stück Karton mit einem kleinen Loch und klebt die Flaschen Hals an Hals zusammen.',
    'Dreht sie um und stoppt die Zeit. Mehr oder weniger Sand – wie lange dauert es?',
  ],
  learn: 'Zeit messen und bauen.',
})
