import { defineGame } from '../types'

export default defineGame({
  id: 'blitzblick',
  title: 'Blitz-Blick',
  emoji: '⚡',
  category: 'lernen',
  minAge: 4,
  minutes: 10,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'gruppe', 'leise'],
  order: 650,
  steps: [
    'Malt auf Zettel Punkte wie auf einem Würfel: 1 bis 6 Punkte, mal geordnet, mal durcheinander.',
    'Zeigt einen Zettel nur ganz kurz – so lange, wie man „Blitz!“ sagt.',
    'Wie viele Punkte waren es? Nicht zählen, nur schauen!',
    'Nochmals zeigen und überprüfen.',
  ],
  learn: 'Mengen auf einen Blick erfassen, ohne zu zählen.',
  variants: 'Schwieriger: zwei Zettel gleichzeitig zeigen und zusammenzählen.',
})
