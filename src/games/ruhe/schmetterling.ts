import { defineGame } from '../types'

export default defineGame({
  id: 'schmetterling',
  title: 'Schmetterlings-Umarmung',
  emoji: '🦋',
  category: 'ruhe',
  minAge: 4,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 430,
  steps: [
    'Kreuzt die Arme vor der Brust und legt die Hände auf die Schultern – wie Schmetterlingsflügel.',
    'Klopft abwechselnd ganz sanft links und rechts, langsam wie ein Herzschlag.',
    'Atmet dabei ruhig und denkt an etwas Schönes.',
    'Das Kind kann das jederzeit allein machen, wenn es aufgeregt ist.',
  ],
  learn: 'Sich selbst beruhigen.',
})
