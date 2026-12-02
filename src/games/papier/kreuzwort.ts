import { defineGame } from '../types'

export default defineGame({
  id: 'kreuzwort',
  title: 'Bilder-Kreuzworträtsel',
  emoji: '✏️',
  category: 'papier',
  minAge: 6,
  minutes: 20,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 340,
  steps: [
    'Zeichnet ein kleines Kreuzworträtsel mit vier bis fünf kurzen Wörtern: OMA, HUND, BALL, AST.',
    'Statt Fragen malt ihr Bilder neben die Zeilen.',
    'Das Kind schreibt die Wörter in die Kästchen. Ein Buchstabe gehört immer zu zwei Wörtern!',
    'Danach baut das Kind ein Rätsel für euch.',
  ],
  learn: 'Wörter schreiben und Buchstaben genau setzen.',
})
