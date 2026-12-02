import { defineGame } from '../types'

export default defineGame({
  id: 'zahlenhaus',
  title: 'Zahlen-Haus',
  emoji: '🏢',
  category: 'lernen',
  minAge: 5,
  minutes: 15,
  items: ['Papier', 'Stifte', 'Bohnen'],
  tags: ['allein', 'leise'],
  order: 940,
  steps: [
    'Zeichnet ein Haus mit einem Dach. Auf das Dach schreibt ihr eine Zahl, zum Beispiel 6.',
    'In jedem Stockwerk gibt es zwei Zimmer. Zusammen müssen immer 6 Leute im Stock wohnen.',
    'Das Kind findet alle Möglichkeiten: 1 und 5, 2 und 4, 3 und 3 … und legt dafür Bohnen.',
    'Neues Haus mit neuer Dachzahl.',
  ],
  learn: 'Zahlen auf verschiedene Arten zerlegen.',
})
