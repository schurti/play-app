import { defineGame } from '../types'

export default defineGame({
  id: 'muehle',
  title: 'Mühle',
  emoji: '⭕',
  category: 'knobeln',
  minAge: 6,
  minutes: 20,
  items: ['Papier', 'Stifte', 'Bohnen', 'Münzen'],
  tags: ['gruppe'],
  order: 410,
  steps: [
    'Zeichnet ein Mühle-Brett: drei Quadrate ineinander, in der Mitte jeder Seite verbunden.',
    'Jeder hat 9 Steine (Bohnen gegen Münzen) und setzt abwechselnd einen auf einen Punkt.',
    'Drei in einer Linie sind eine Mühle: Dann darf man dem anderen einen Stein wegnehmen.',
    'Sind alle gesetzt, wird gezogen. Wer nur noch zwei Steine hat, verliert.',
  ],
  learn: 'Strategisch denken und Muster erkennen.',
})
