import { defineGame } from '../types'

export default defineGame({
  id: 'farbverwirrung',
  title: 'Farben-Verwirrung',
  emoji: '🎨',
  category: 'lernen',
  minAge: 6,
  minutes: 10,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 1010,
  steps: [
    'Schreibt Farbwörter in der falschen Farbe auf: ROT mit grünem Stift, BLAU mit gelbem Stift.',
    'Das Kind soll so schnell wie möglich die Farbe der Schrift sagen – nicht das Wort!',
    'Gar nicht so einfach! Das Gehirn will immer lesen.',
    'Stoppt die Zeit und versucht es nochmals.',
  ],
  learn: 'Konzentration und Lesen bewusst erleben.',
})
