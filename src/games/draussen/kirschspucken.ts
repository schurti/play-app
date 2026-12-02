import { defineGame } from '../types'

export default defineGame({
  id: 'kirschspucken',
  title: 'Kirschstein-Weitspucken',
  emoji: '🍒',
  category: 'draussen',
  minAge: 4,
  minutes: 10,
  items: ['Obst', 'Kreide'],
  tags: ['gruppe'],
  seasons: ['sommer'],
  order: 650,
  steps: [
    'Esst ein paar Kirschen und behaltet die Steine im Mund.',
    'Stellt euch an eine Kreidelinie.',
    'Spuckt den Stein so weit wie möglich und markiert, wo er landet.',
    'Wer spuckt am weitesten?',
  ],
  learn: 'Atemkraft und Spass an Sommerfrüchten.',
  adultNote:
    'Nur mit Kindern spielen, die Steine sicher ausspucken und nicht verschlucken.',
})
