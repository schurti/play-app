import { defineGame } from '../types'

export default defineGame({
  id: 'schoggicrossies',
  title: 'Schoggi-Crossies',
  emoji: '🍫',
  category: 'kochen',
  minAge: 3,
  minutes: 20,
  items: ['Schüssel', 'Backpapier', 'Löffel'],
  tags: ['gruppe'],
  order: 470,
  steps: [
    'Schmelzt Schokolade im Wasserbad.',
    'Rührt Cornflakes darunter, bis alles schokoladig ist.',
    'Das Kind setzt mit zwei Teelöffeln kleine Häufchen auf Backpapier.',
    'Kühl stellen – fertig ist ein knuspriges Dessert.',
  ],
  learn: 'Einfaches Dessert selbst herstellen.',
  adultNote: 'Das Wasserbad bedient ein Erwachsener.',
})
