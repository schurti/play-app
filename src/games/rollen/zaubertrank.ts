import { defineGame } from '../types'

export default defineGame({
  id: 'zaubertrank',
  title: 'Zaubertrank-Küche',
  emoji: '🧪',
  category: 'rollen',
  minAge: 3,
  minutes: 20,
  items: ['Becher', 'Wasser', 'Farbe', 'Gewürze', 'Löffel'],
  tags: ['allein'],
  order: 370,
  steps: [
    'Stellt Becher, Schüsseln und Löffel bereit, dazu Wasser, Lebensmittelfarbe, Kräuter, Blüten und ein Prise Glitzer.',
    'Das Kind ist Zauberer und mischt Tränke.',
    'Jeder Trank bekommt einen Namen und eine Wirkung: Unsichtbar-Trank, Schnell-Wachs-Trank.',
    'Mit etwas Natron und Essig wird es sogar sprudelnd!',
  ],
  learn: 'Mischen, Fantasie und Ausprobieren.',
  adultNote: 'Die Zaubertränke werden nicht getrunken.',
})
