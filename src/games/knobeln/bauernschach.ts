import { defineGame } from '../types'

export default defineGame({
  id: 'bauernschach',
  title: 'Bauern-Schach',
  emoji: '🤴',
  category: 'knobeln',
  minAge: 6,
  minutes: 20,
  items: ['Papier', 'Stifte', 'Bohnen', 'Münzen'],
  tags: ['gruppe'],
  order: 400,
  steps: [
    'Zeichnet ein Brett mit 8 mal 8 Feldern oder nehmt ein Schachbrett.',
    'Jeder bekommt 8 Bauern (Bohnen oder Münzen) auf die zweitletzte Reihe.',
    'Bauern ziehen ein Feld geradeaus, beim ersten Zug auch zwei, und schlagen schräg nach vorne.',
    'Wer zuerst einen Bauern auf die andere Seite bringt, gewinnt.',
  ],
  learn: 'Vorausplanen und die ersten Schachregeln lernen.',
})
