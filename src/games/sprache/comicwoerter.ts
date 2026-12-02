import { defineGame } from '../types'

export default defineGame({
  id: 'comicwoerter',
  title: 'Peng! Zisch! Plopp!',
  emoji: '💥',
  category: 'sprache',
  minAge: 4,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 290,
  steps: [
    'Sammelt Comic-Wörter für Geräusche: Peng, Zisch, Plopp, Knirsch, Blubb, Rumms.',
    'Eine Person sagt ein Wort. Die anderen suchen in der Wohnung etwas, das so klingt.',
    'Macht das Geräusch damit vor: Ist es ein Plopp oder eher ein Plupp?',
    'Erfindet für neue Geräusche eigene Wörter.',
  ],
  learn: 'Klangwörter erfinden und Laute nachahmen.',
})
