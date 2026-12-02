import { defineGame } from '../types'

export default defineGame({
  id: 'eiswuerfelangeln',
  title: 'Eiswürfel angeln',
  emoji: '🧊',
  category: 'wasser',
  minAge: 4,
  minutes: 10,
  items: ['Gläser', 'Wasser', 'Schnur', 'Salz'],
  tags: ['allein'],
  order: 340,
  steps: [
    'Legt einen Eiswürfel in ein Glas Wasser.',
    'Legt ein Stück Schnur auf den Eiswürfel.',
    'Streut eine Prise Salz darüber und wartet eine Minute.',
    'Zieht vorsichtig an der Schnur: Der Eiswürfel hängt dran!',
  ],
  learn: 'Salz, Schmelzen und Gefrieren beobachten.',
})
