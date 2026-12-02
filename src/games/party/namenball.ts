import { defineGame } from '../types'

export default defineGame({
  id: 'namenball',
  title: 'Namens-Ball',
  emoji: '🏐',
  category: 'party',
  minAge: 4,
  minutes: 10,
  items: ['Ball'],
  tags: ['gruppe'],
  order: 370,
  steps: [
    'Alle stehen im Kreis. Wer den Ball hat, sagt seinen Namen und sein Lieblingstier.',
    'Dann ruft er einen anderen Namen und wirft den Ball zu dieser Person.',
    'Wer fängt, sagt wieder seinen Namen und wirft weiter.',
    'Später: Jeder sagt den Namen und das Lieblingstier der Person, der er zuwirft.',
  ],
  learn: 'Kennenlernen, Namen merken und Werfen.',
})
