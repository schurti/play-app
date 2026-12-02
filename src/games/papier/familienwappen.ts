import { defineGame } from '../types'

export default defineGame({
  id: 'familienwappen',
  title: 'Familien-Wappen',
  emoji: '🏰',
  category: 'papier',
  minAge: 5,
  minutes: 25,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 430,
  steps: [
    'Zeichnet einen grossen Schild und teilt ihn in vier Felder.',
    'In jedes Feld kommt etwas, das zu eurer Familie passt: ein Lieblingstier, ein Hobby, ein Essen, ein Ort.',
    'Erfindet einen Familien-Spruch für das Band darunter.',
    'Hängt das Wappen an die Zimmertür.',
  ],
  learn: 'Zusammengehörigkeit zeigen und Symbole erfinden.',
})
