import { defineGame } from '../types'

export default defineGame({
  id: 'speed',
  title: 'Speed',
  emoji: '⚡',
  category: 'karten',
  minAge: 6,
  minutes: 10,
  items: ['Spielkarten'],
  tags: ['gruppe'],
  order: 230,
  steps: [
    'Zwei Spieler. Jeder bekommt die Hälfte der Karten und nimmt 5 auf die Hand.',
    'In die Mitte kommen zwei offene Karten.',
    'Gleichzeitig und ohne zu warten legt jeder Karten ab, die um eins höher oder tiefer sind: Auf eine 7 passt 6 oder 8.',
    'Geht es nicht mehr weiter, legen beide eine neue Karte in die Mitte. Wer zuerst keine Karten mehr hat, gewinnt!',
  ],
  learn: 'Schnelles Rechnen und Reaktion.',
})
