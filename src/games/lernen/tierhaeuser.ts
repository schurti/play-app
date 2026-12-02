import { defineGame } from '../types'

export default defineGame({
  id: 'tierhaeuser',
  title: 'Wer wohnt wo?',
  emoji: '🏠',
  category: 'lernen',
  minAge: 3,
  minutes: 15,
  items: ['Papier', 'Stifte', 'Kuscheltier'],
  tags: ['gruppe'],
  order: 740,
  steps: [
    'Malt auf grosse Blätter verschiedene Lebensräume: Wald, Meer, Bauernhof, Wüste, Eis.',
    'Legt die Blätter auf den Boden.',
    'Bringt Kuscheltiere oder Spielfiguren und setzt jedes Tier in sein Zuhause.',
    'Erzählt: Warum lebt der Eisbär nicht in der Wüste?',
  ],
  learn: 'Tiere und ihre Lebensräume kennenlernen.',
})
