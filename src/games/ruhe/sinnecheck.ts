import { defineGame } from '../types'

export default defineGame({
  id: 'sinnecheck',
  title: '5 – 4 – 3 – 2 – 1',
  emoji: '🖐️',
  category: 'ruhe',
  minAge: 5,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 510,
  steps: [
    'Wenn das Kind aufgeregt oder unruhig ist, macht ihr den Sinne-Check.',
    'Nenne 5 Dinge, die du siehst. 4 Dinge, die du hörst.',
    '3 Dinge, die du fühlst. 2 Dinge, die du riechst. 1 Ding, das du schmeckst.',
    'Danach: Wie geht es dir jetzt?',
  ],
  learn: 'Sich im Moment verankern und beruhigen.',
})
