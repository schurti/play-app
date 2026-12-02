import { defineGame } from '../types'

export default defineGame({
  id: 'voelkerball',
  title: 'Mini-Völkerball',
  emoji: '🏐',
  category: 'draussen',
  minAge: 6,
  minutes: 20,
  items: ['Ball', 'Kreide'],
  tags: ['gruppe'],
  order: 360,
  steps: [
    'Zeichnet ein Spielfeld mit einer Mittellinie. Zwei Teams stehen je in einer Hälfte.',
    'Werft einen weichen Ball auf die Gegner. Wer unterhalb der Schultern getroffen wird, geht hinter das gegnerische Feld.',
    'Von dort darf man weiter mitwerfen. Wer einen Ball fängt, ist nicht abgeworfen.',
    'Ist ein Team ganz draussen, beginnt eine neue Runde.',
  ],
  learn: 'Werfen, Fangen, Ausweichen und Teamgeist.',
  adultNote: 'Nur einen weichen Ball verwenden und nie auf den Kopf zielen.',
})
