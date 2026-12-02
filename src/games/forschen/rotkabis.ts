import { defineGame } from '../types'

export default defineGame({
  id: 'rotkabis',
  title: 'Rotkabis-Zauberwasser',
  emoji: '🧪',
  category: 'forschen',
  minAge: 5,
  minutes: 25,
  items: ['Töpfe', 'Gläser', 'Zitrone', 'Essig & Natron'],
  tags: ['gruppe'],
  order: 440,
  steps: [
    'Ein Erwachsener kocht klein geschnittenen Rotkabis in Wasser, bis es violett ist. Abkühlen und absieben.',
    'Füllt das Zauberwasser in mehrere Gläser.',
    'Gebt verschiedene Dinge hinzu: Zitronensaft, Essig, Natron, Seife.',
    'Das Wasser wird rosa, blau oder grün! Säure macht es rot, Lauge blau.',
  ],
  learn: 'Säuren und Laugen mit einem natürlichen Farbstoff erkennen.',
})
