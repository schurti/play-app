import { defineGame } from '../types'

export default defineGame({
  id: 'beduerfnisse',
  title: 'Was brauche ich gerade?',
  emoji: '🥺',
  category: 'gefuehle',
  minAge: 2,
  minutes: 10,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 360,
  steps: [
    'Malt Karten mit Bildern: Hunger, Durst, müde, Kuscheln, Bewegung, Ruhe, Hilfe, WC.',
    'Hängt sie an einen Ort, den das Kind gut erreicht.',
    'Wenn das Kind quengelt oder traurig ist, fragt: „Was brauchst du gerade?“ Es zeigt auf eine Karte.',
    'Über die Zeit lernt das Kind, sich selbst besser zu spüren.',
  ],
  learn: 'Eigene Bedürfnisse erkennen und mitteilen.',
})
