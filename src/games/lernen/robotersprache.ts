import { defineGame } from '../types'

export default defineGame({
  id: 'robotersprache',
  title: 'Roboter-Sprache',
  emoji: '🤖',
  category: 'lernen',
  minAge: 5,
  minutes: 10,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 800,
  steps: [
    'Ihr seid ein Roboter und sprecht Wörter in Einzel-Lauten: „H – U – T“.',
    'Das Kind rät das Wort und zeigt darauf, wenn es im Raum ist.',
    'Dann spricht das Kind wie ein Roboter, und ihr ratet.',
    'Mit kurzen Wörtern beginnen: Ei, Ohr, Mund, Ball, Sofa.',
  ],
  learn:
    'Wörter in Laute zerlegen und wieder zusammensetzen – wichtig fürs Lesen.',
})
