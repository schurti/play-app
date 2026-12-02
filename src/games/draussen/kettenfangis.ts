import { defineGame } from '../types'

export default defineGame({
  id: 'kettenfangis',
  title: 'Ketten-Fangis',
  emoji: '🔗',
  category: 'draussen',
  minAge: 5,
  minutes: 15,
  items: [],
  tags: ['gruppe'],
  order: 330,
  steps: [
    'Ein Kind ist der Fänger.',
    'Wer gefangen wird, hält dem Fänger die Hand – die Kette wird immer länger.',
    'Nur die Kinder an den beiden Enden dürfen fangen.',
    'Reisst die Kette, muss sie sich erst wieder verbinden. Wer bleibt zuletzt übrig?',
  ],
  learn: 'Zusammenarbeit, Ausdauer und Absprache beim Laufen.',
})
