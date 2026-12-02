import { defineGame } from '../types'

export default defineGame({
  id: 'buchstabensalat',
  title: 'Buchstaben-Salat',
  emoji: '🥗',
  category: 'knobeln',
  minAge: 6,
  minutes: 10,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'gruppe'],
  order: 420,
  steps: [
    'Schreibt Buchstaben eines kurzen Wortes durcheinander auf Zettel: T-U-A.',
    'Das Kind schiebt die Zettel, bis ein Wort entsteht: AUT? TAU? Nein – AUTO braucht noch ein O!',
    'Gebt einen Hinweis: „Es fährt auf der Strasse.“',
    'Wer findet aus denselben Buchstaben mehrere Wörter? (REGAL – LAGER)',
  ],
  learn: 'Buchstaben zu Wörtern zusammensetzen.',
})
