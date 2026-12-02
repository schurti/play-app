import { defineGame } from '../types'

export default defineGame({
  id: 'handmassage',
  title: 'Hand-Massage',
  emoji: '✋',
  category: 'ruhe',
  minAge: 3,
  minutes: 10,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 400,
  steps: [
    'Nehmt ein bisschen Handcreme.',
    'Massiert die Hand des Kindes: jeden Finger einzeln von der Wurzel bis zur Spitze, dann kreisend die Handfläche.',
    'Erzählt dazu einen Reim: „Das ist der Daumen …“ oder benennt jeden Finger.',
    'Dann massiert das Kind eure Hand.',
  ],
  learn: 'Berührung, Entspannung und Körperwahrnehmung.',
})
