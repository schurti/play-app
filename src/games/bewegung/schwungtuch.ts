import { defineGame } from '../types'

export default defineGame({
  id: 'schwungtuch',
  title: 'Leintuch-Schwungtuch',
  emoji: '🎪',
  category: 'bewegung',
  minAge: 3,
  minutes: 15,
  items: ['Decke', 'Ball', 'Kuscheltier'],
  tags: ['gruppe'],
  order: 610,
  steps: [
    'Haltet ein grosses Leintuch an den Ecken fest – jeder eine Seite.',
    'Legt einen Ball oder ein Kuscheltier in die Mitte und lasst es hüpfen.',
    'Gemeinsam hoch und tief: Das Tuch wird zum Zelt, und die Kinder rennen darunter durch.',
    'Kleine Kinder dürfen sich auch hineinlegen und sanft geschaukelt werden.',
  ],
  learn: 'Zusammenarbeit und Koordination in der Gruppe.',
})
