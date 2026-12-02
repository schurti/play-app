import { defineGame } from '../types'

export default defineGame({
  id: 'klappenzu',
  title: 'Klappen zu!',
  emoji: '🔟',
  category: 'karten',
  minAge: 6,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 310,
  steps: [
    'Schreibt die Zahlen 1 bis 9 auf neun Zettel und legt sie offen nebeneinander.',
    'Würfelt mit zwei Würfeln und zählt zusammen, zum Beispiel 8.',
    'Dreht Zettel um, die zusammen 8 ergeben: 8 oder 5+3 oder 1+2+5.',
    'Geht es nicht mehr, zählt ihr die offenen Zahlen zusammen. Wer die kleinste Summe hat, gewinnt.',
  ],
  learn: 'Zahlen zerlegen und clever kombinieren.',
  tool: 'dice',
})
