import { defineGame } from '../types'

export default defineGame({
  id: 'kletterbaum',
  title: 'Menschen-Klettergerüst',
  emoji: '🧗',
  category: 'bewegung',
  minAge: 3,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 820,
  steps: [
    'Ein Erwachsener stellt sich breitbeinig und fest hin.',
    'Das Kind klettert an ihm hoch: über die Knie auf die Hüfte, bis auf die Schultern.',
    'Haltet euch an den Händen fest, damit es sicher ist.',
    'Oben angekommen: Was sieht man von hier? Dann vorsichtig wieder hinunter.',
  ],
  learn: 'Kraft, Mut und Vertrauen.',
  adultNote: 'Nur mit einem kräftigen Erwachsenen und auf weichem Boden.',
})
