import { defineGame } from '../types'

export default defineGame({
  id: 'alumalerei',
  title: 'Glänzende Alu-Bilder',
  emoji: '✨',
  category: 'malen',
  minAge: 3,
  minutes: 15,
  items: ['Alufolie', 'Farbe', 'Pinsel', 'Karton'],
  tags: ['allein'],
  order: 490,
  steps: [
    'Klebt ein Stück Alufolie auf einen Karton.',
    'Malt mit Farbe auf die glänzende Fläche – sie rutscht und schimmert.',
    'Kratzt mit einem Stäbchen Muster hinein.',
    'Wie sieht das Bild im Licht der Taschenlampe aus?',
  ],
  learn: 'Neue Malgründe ausprobieren.',
})
