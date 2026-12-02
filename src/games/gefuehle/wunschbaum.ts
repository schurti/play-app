import { defineGame } from '../types'

export default defineGame({
  id: 'wunschbaum',
  title: 'Wunsch-Baum',
  emoji: '🌳',
  category: 'gefuehle',
  minAge: 4,
  minutes: 20,
  items: ['Papier', 'Stifte', 'Schnur'],
  tags: ['gruppe'],
  occasions: ['silvester'],
  order: 390,
  steps: [
    'Stellt einen Ast in eine Vase oder malt einen Baum an die Wand.',
    'Schneidet Blätter aus Papier.',
    'Jeder schreibt oder malt einen guten Wunsch für jemand anderen: „Dass Oma gesund bleibt.“',
    'Hängt die Wünsche an den Baum und lest sie zusammen.',
  ],
  learn: 'An andere denken und gute Wünsche aussprechen.',
})
