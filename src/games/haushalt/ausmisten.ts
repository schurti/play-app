import { defineGame } from '../types'

export default defineGame({
  id: 'ausmisten',
  title: 'Spielzeug ausmisten',
  emoji: '📦',
  category: 'haushalt',
  minAge: 4,
  minutes: 30,
  items: ['Karton', 'Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 290,
  steps: [
    'Holt alle Spielsachen aus einer Kiste.',
    'Das Kind sortiert in drei Kartons: behalten, verschenken, kaputt.',
    'Was verschenkt wird, kann in die Kita, zu jüngeren Kindern oder an einen Flohmarkt-Stand.',
    'Am Flohmarkt darf das Kind selbst verkaufen und das Geld zählen.',
  ],
  learn: 'Entscheiden, Loslassen und Teilen.',
})
