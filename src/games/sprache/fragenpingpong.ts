import { defineGame } from '../types'

export default defineGame({
  id: 'fragenpingpong',
  title: 'Fragen-Pingpong',
  emoji: '🏓',
  category: 'sprache',
  minAge: 6,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 310,
  steps: [
    'Zwei Personen führen ein Gespräch nur mit Fragen.',
    '„Wollen wir Glace essen?“ – „Welche Sorte magst du?“ – „Warum fragst du?“',
    'Wer eine Antwort statt einer Frage gibt oder zu lange überlegt, hat verloren.',
    'Dann ist die nächste Person dran.',
  ],
  learn: 'Flexibles Sprechen und Fragen bilden.',
})
