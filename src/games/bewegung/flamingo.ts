import { defineGame } from '../types'

export default defineGame({
  id: 'flamingo',
  title: 'Flamingo-Wettbewerb',
  emoji: '🦩',
  category: 'bewegung',
  minAge: 3,
  minutes: 5,
  items: [],
  tags: ['allein', 'gruppe'],
  order: 740,
  steps: [
    'Alle stehen wie Flamingos auf einem Bein.',
    'Wer kann am längsten stehen bleiben?',
    'Die Zuschauer dürfen Grimassen schneiden und Witze erzählen – aber nicht berühren!',
    'Nächste Runde: Augen zu oder auf dem anderen Bein.',
  ],
  learn: 'Gleichgewicht und Konzentration.',
})
