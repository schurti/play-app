import { defineGame } from '../types'

export default defineGame({
  id: 'stiefelweitwurf',
  title: 'Gummistiefel-Weitwurf',
  emoji: '🥾',
  category: 'party',
  minAge: 4,
  minutes: 15,
  items: ['Kreide'],
  tags: ['gruppe'],
  place: 'draussen',
  order: 350,
  steps: [
    'Sammelt alte Gummistiefel.',
    'Zieht mit Kreide oder einem Stock eine Abwurflinie.',
    'Jeder wirft einen Stiefel so weit wie möglich. Markiert die Landestelle.',
    'Rückwärts, über die Schulter oder mit dem Fuss geschleudert – wer erfindet die beste Technik?',
  ],
  learn: 'Kraft, Technik und Lachen.',
})
