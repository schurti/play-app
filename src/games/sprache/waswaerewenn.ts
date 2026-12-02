import { defineGame } from '../types'

export default defineGame({
  id: 'waswaerewenn',
  title: 'Was wäre, wenn …?',
  emoji: '🤔',
  category: 'sprache',
  minAge: 4,
  minutes: 10,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 220,
  steps: [
    'Stellt eine verrückte Frage: „Was wäre, wenn Hunde reden könnten?“',
    'Jede Person erzählt, was dann passieren würde.',
    'Weitere Fragen: Was wäre, wenn es Glace regnen würde? Wenn du so klein wie eine Maus wärst?',
    'Dann darf das Kind eine Was-wäre-wenn-Frage stellen.',
  ],
  learn: 'Fantasie, Ursache und Wirkung in Worte fassen.',
})
