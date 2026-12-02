import { defineGame } from '../types'

export default defineGame({
  id: 'lichtfangis',
  title: 'Taschenlampen-Fangis',
  emoji: '🔦',
  category: 'bewegung',
  minAge: 4,
  minutes: 15,
  items: ['Taschenlampe'],
  tags: ['gruppe'],
  order: 750,
  steps: [
    'Macht ein Zimmer dunkel und räumt Stolperfallen weg.',
    'Eine Person ist der Fänger mit der Taschenlampe.',
    'Wer vom Lichtstrahl getroffen wird, ist gefangen und erstarrt.',
    'Der Letzte, der noch frei ist, bekommt die Lampe.',
  ],
  learn: 'Schleichen, Ausweichen und Mut im Dunkeln.',
})
