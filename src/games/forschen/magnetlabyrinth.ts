import { defineGame } from '../types'

export default defineGame({
  id: 'magnetlabyrinth',
  title: 'Magnet-Labyrinth',
  emoji: '🧲',
  category: 'forschen',
  minAge: 4,
  minutes: 25,
  items: ['Magnet', 'Karton', 'Stifte', 'Klammern'],
  tags: ['allein'],
  order: 660,
  steps: [
    'Zeichnet ein Labyrinth auf einen dünnen Karton oder einen Teller.',
    'Legt eine Büroklammer an den Start.',
    'Haltet einen Magneten unter den Karton und führt die Klammer durch das Labyrinth.',
    'Durch welche Materialien wirkt der Magnet noch? Probiert Holz, Glas und Buch.',
  ],
  learn: 'Magnetkraft durch Dinge hindurch entdecken.',
})
