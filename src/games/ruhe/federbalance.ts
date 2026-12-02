import { defineGame } from '../types'

export default defineGame({
  id: 'federbalance',
  title: 'Feder balancieren',
  emoji: '🪶',
  category: 'ruhe',
  minAge: 4,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 490,
  steps: [
    'Legt eine Feder auf die Fingerspitze oder die Handfläche.',
    'Versucht, sie so lange wie möglich im Gleichgewicht zu halten – ganz ruhig!',
    'Schwieriger: auf dem Handrücken, auf der Nase, beim langsamen Gehen.',
    'Atmet ganz leise, sonst fliegt sie weg.',
  ],
  learn: 'Konzentration und Körperkontrolle.',
})
