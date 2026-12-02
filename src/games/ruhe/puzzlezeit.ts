import { defineGame } from '../types'

export default defineGame({
  id: 'puzzlezeit',
  title: 'Puzzle-Zeit',
  emoji: '🧩',
  category: 'ruhe',
  minAge: 3,
  minutes: 30,
  items: [],
  tags: ['allein', 'leise'],
  order: 380,
  steps: [
    'Wählt ein Puzzle, das zum Kind passt – lieber etwas zu leicht als zu schwer.',
    'Sucht zuerst alle Randteile und legt den Rahmen.',
    'Sortiert die übrigen Teile nach Farben.',
    'Erzählt euch dazu leise, was auf dem Bild passiert. Lasst das fertige Puzzle einen Tag liegen.',
  ],
  learn: 'Geduld, Ausdauer und genaues Hinschauen.',
})
