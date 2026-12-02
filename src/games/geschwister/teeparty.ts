import { defineGame } from '../types'

export default defineGame({
  id: 'teeparty',
  title: 'Tee-Party zu zweit',
  emoji: '🫖',
  category: 'geschwister',
  minAge: 3,
  minutes: 20,
  items: ['Becher', 'Teller', 'Tuch'],
  tags: ['gruppe'],
  order: 250,
  steps: [
    'Die Geschwister decken einen kleinen Tisch mit Tuch, Bechern und Tellern.',
    'Jeder bereitet etwas vor: das eine giesst Tee oder Sirup ein, das andere legt Guetzli auf den Teller.',
    'Verkleidet euch und sprecht ganz vornehm miteinander.',
    'Kuscheltiere dürfen auch eingeladen werden.',
  ],
  learn: 'Gemeinsam etwas gestalten und Höflichkeit üben.',
})
