import { defineGame } from '../types'

export default defineGame({
  id: 'daumenkino',
  title: 'Daumenkino',
  emoji: '🎬',
  category: 'papier',
  minAge: 6,
  minutes: 30,
  items: ['Papier', 'Stifte', 'Klammern'],
  tags: ['allein', 'leise'],
  order: 420,
  steps: [
    'Schneidet 20 kleine, gleich grosse Zettel und klammert sie am linken Rand zusammen.',
    'Zeichnet auf den letzten Zettel einen Ball unten.',
    'Auf jedem Zettel davor zeichnet ihr den Ball ein bisschen höher – und dann wieder tiefer.',
    'Lasst die Seiten mit dem Daumen schnell durchlaufen: Der Ball hüpft!',
  ],
  learn: 'Wie Trickfilme funktionieren und Geduld beim Zeichnen.',
})
