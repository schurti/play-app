import { defineGame } from '../types'

export default defineGame({
  id: 'operngespraech',
  title: 'Opern-Gespräch',
  emoji: '🎭',
  category: 'musik',
  minAge: 4,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 490,
  steps: [
    'Abgemacht: Für zehn Minuten wird nicht gesprochen, sondern nur gesungen!',
    '„Wer möchte noch Brot?“ singt ihr in hohen Tönen wie in der Oper.',
    'Die Antworten kommen auch gesungen: „Ich, ich, ich – bitte für mich!“',
    'Ganz dramatisch, mit grossen Gesten.',
  ],
  learn: 'Stimme spielerisch einsetzen und viel Lachen.',
})
