import { defineGame } from '../types'

export default defineGame({
  id: 'wonase',
  title: 'Wo ist deine Nase?',
  emoji: '👃',
  category: 'lernen',
  minAge: 1,
  maxAge: 3,
  minutes: 5,
  items: ['Kuscheltier', 'Spiegel'],
  tags: ['leise'],
  order: 730,
  steps: [
    'Setzt euch mit dem Kind vor einen Spiegel.',
    'Fragt: „Wo ist deine Nase?“ und zeigt auf eure eigene Nase.',
    'Weiter mit Ohren, Bauch, Füssen, Haaren und Knien.',
    'Nun beim Kuscheltier: Wo hat der Teddy seine Nase?',
  ],
  learn: 'Körperteile benennen und zeigen.',
})
