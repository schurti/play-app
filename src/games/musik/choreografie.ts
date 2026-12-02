import { defineGame } from '../types'

export default defineGame({
  id: 'choreografie',
  title: 'Familien-Choreografie',
  emoji: '💃',
  category: 'musik',
  minAge: 4,
  minutes: 20,
  items: ['Handy'],
  tags: ['gruppe'],
  order: 320,
  steps: [
    'Wählt ein Lieblingslied.',
    'Jeder erfindet einen Tanzschritt: drehen, hüpfen, Arme kreisen, auf den Boden tippen.',
    'Setzt die Schritte zu einem Tanz zusammen und übt ihn, bis alle ihn können.',
    'Führt den Tanz auf – und filmt ihn.',
  ],
  learn: 'Bewegungsabfolgen merken und gemeinsam gestalten.',
})
