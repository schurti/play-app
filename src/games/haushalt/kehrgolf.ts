import { defineGame } from '../types'

export default defineGame({
  id: 'kehrgolf',
  title: 'Kehr-Golf',
  emoji: '🧹',
  category: 'haushalt',
  minAge: 3,
  minutes: 10,
  items: ['Besen', 'Papier', 'Klebeband'],
  tags: ['allein', 'gruppe'],
  order: 250,
  steps: [
    'Klebt ein Quadrat mit Klebeband auf den Boden: Das ist das Loch.',
    'Verteilt zerknüllte Papierkugeln im Raum.',
    'Das Kind kehrt alle Kugeln mit dem Besen ins Quadrat.',
    'Stoppt die Zeit oder zählt die Besenstriche. Dann ist echter Schmutz dran!',
  ],
  learn: 'Den Besen geschickt führen.',
})
