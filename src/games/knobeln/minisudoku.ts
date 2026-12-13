import { defineGame } from '../types'

export default defineGame({
  id: 'minisudoku',
  title: 'Mini-Sudoku',
  emoji: '🟦',
  category: 'knobeln',
  minAge: 4,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 500,
  steps: [
    'Wählt oben das Alter. Die Rätsel passen sich danach von selbst an.',
    'Tippt ein leeres Feld an und dann das Bild, das hineingehört.',
    'Jedes Bild darf in jeder Reihe und jeder Spalte nur einmal vorkommen, bei 4 × 4 auch in jedem Viererblock.',
    'Mit 4 Jahren gibt es 3 × 3 Felder, mit 5 Jahren 4 × 4 und ab 6 Jahren Zahlen statt Bilder. Der Tipp 💡 graut aus, was nicht passt.',
  ],
  learn: 'Logisch kombinieren und Regeln konsequent anwenden.',
  adultNote:
    'Ein Spiel am Bildschirm: Danach zeichnet ihr ein Bilder-Sudoku auf Papier.',
  tool: 'sudoku',
  realGame: 'bildersudoku',
})
