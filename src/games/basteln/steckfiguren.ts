import { defineGame } from '../types'

export default defineGame({
  id: 'steckfiguren',
  title: 'Steck-Tiere aus Karton',
  emoji: '🦒',
  category: 'basteln',
  minAge: 5,
  minutes: 30,
  items: ['Karton', 'Stifte'],
  tags: ['allein'],
  order: 720,
  steps: [
    'Zeichnet auf dünnen Karton einen Tierkörper und separat Beine, Hals oder Flügel.',
    'Schneidet alles aus und schneidet kleine Schlitze in die Teile.',
    'Steckt die Teile ineinander: Das Tier steht von allein!',
    'Erfindet neue Mischtiere aus den Teilen.',
  ],
  learn: 'Räumliches Denken und Schneiden.',
})
