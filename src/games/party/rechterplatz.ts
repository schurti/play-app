import { defineGame } from '../types'

export default defineGame({
  id: 'rechterplatz',
  title: 'Mein rechter Platz ist leer',
  emoji: '🪑',
  category: 'party',
  minAge: 4,
  minutes: 15,
  items: [],
  tags: ['gruppe'],
  order: 360,
  steps: [
    'Alle sitzen im Kreis, ein Stuhl ist frei.',
    'Wer links vom leeren Stuhl sitzt, ruft: „Mein rechter Platz ist leer, ich wünsche mir die Mia als Katze her!“',
    'Mia kommt als Katze auf allen Vieren und miauend zum Platz.',
    'Nun ist ein neuer Platz frei. Wer daneben sitzt, wünscht sich jemanden her.',
  ],
  learn: 'Namen lernen, Fantasie und Gemeinschaft.',
})
