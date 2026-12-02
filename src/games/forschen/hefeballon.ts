import { defineGame } from '../types'

export default defineGame({
  id: 'hefeballon',
  title: 'Hefe bläst den Ballon auf',
  emoji: '🎈',
  category: 'forschen',
  minAge: 5,
  minutes: 30,
  items: ['PET-Flasche', 'Ballon', 'Wasser'],
  tags: ['gruppe'],
  order: 690,
  steps: [
    'Füllt lauwarmes Wasser in eine kleine PET-Flasche.',
    'Gebt einen halben Würfel Hefe und zwei Löffel Zucker dazu und schüttelt.',
    'Stülpt einen Ballon über den Flaschenhals.',
    'Wartet eine halbe Stunde an einem warmen Ort: Der Ballon füllt sich! Die Hefe frisst Zucker und macht Gas.',
  ],
  learn: 'Hefe als Lebewesen verstehen – darum geht Brot auf.',
})
