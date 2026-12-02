import { defineGame } from '../types'

export default defineGame({
  id: 'farbnoten',
  title: 'Farb-Noten',
  emoji: '🎹',
  category: 'musik',
  minAge: 4,
  minutes: 20,
  items: ['Papier', 'Stifte', 'Gläser', 'Wasser'],
  tags: ['allein', 'leise'],
  order: 310,
  steps: [
    'Klebt farbige Punkte auf die Tasten eines Glockenspiels, Xylofons oder Klaviers – oder nehmt eure Wassergläser.',
    'Schreibt ein einfaches Lied als Farbfolge auf: Rot, Rot, Grün, Grün, Blau, Blau, Grün.',
    'Das Kind spielt das Lied nach Farben.',
    'Erkennt ihr das Lied? Dann erfindet das Kind eine eigene Farb-Melodie.',
  ],
  learn: 'Erste Notenschrift und Melodien spielen.',
})
