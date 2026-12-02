import { defineGame } from '../types'

export default defineGame({
  id: 'wackelinsel',
  title: 'Wackel-Insel',
  emoji: '🏝️',
  category: 'bewegung',
  minAge: 3,
  minutes: 10,
  items: ['Kissen', 'Ball'],
  tags: ['allein', 'gruppe'],
  order: 600,
  steps: [
    'Stapelt zwei weiche Kissen als Insel.',
    'Das Kind steht darauf und versucht, das Gleichgewicht zu halten.',
    'Werft ihm einen Ball zu. Schafft es den Fang, ohne von der Insel zu fallen?',
    'Schwieriger: auf einem Bein, mit geschlossenen Augen oder in die Hocke gehen.',
  ],
  learn: 'Gleichgewicht und Tiefensensibilität.',
})
