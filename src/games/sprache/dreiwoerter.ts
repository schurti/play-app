import { defineGame } from '../types'

export default defineGame({
  id: 'dreiwoerter',
  title: 'Drei-Wörter-Geschichte',
  emoji: '🧙',
  category: 'sprache',
  minAge: 4,
  minutes: 10,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 260,
  steps: [
    'Das Kind nennt drei Wörter, die nicht zusammenpassen: Krokodil, Zahnbürste, Mond.',
    'Ihr erfindet eine Geschichte, in der alle drei Wörter vorkommen.',
    'Dann gebt ihr dem Kind drei Wörter.',
    'Zum Einschlafen besonders schön.',
  ],
  learn: 'Zusammenhänge erfinden und frei erzählen.',
  tool: 'story',
})
