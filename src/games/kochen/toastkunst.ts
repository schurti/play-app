import { defineGame } from '../types'

export default defineGame({
  id: 'toastkunst',
  title: 'Bemalter Toast',
  emoji: '🥪',
  category: 'kochen',
  minAge: 3,
  minutes: 15,
  items: ['Becher', 'Pinsel'],
  tags: ['allein'],
  order: 430,
  steps: [
    'Mischt in kleinen Bechern etwas Milch mit Lebensmittelfarbe.',
    'Das Kind malt mit einem sauberen Pinsel Bilder auf Toastbrot.',
    'Toastet das Brot: Die Farben werden kräftig.',
    'Mit Butter oder Konfitüre essen!',
  ],
  learn: 'Malen und Essen verbinden.',
  adultNote: 'Den Toaster bedient ein Erwachsener.',
})
