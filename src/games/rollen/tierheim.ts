import { defineGame } from '../types'

export default defineGame({
  id: 'tierheim',
  title: 'Tierheim',
  emoji: '🐶',
  category: 'rollen',
  minAge: 3,
  minutes: 25,
  items: ['Kuscheltier', 'Karton', 'Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 320,
  steps: [
    'Baut aus Schachteln Gehege für die Kuscheltiere.',
    'Das Kind ist Tierpfleger: Es füttert, bürstet und spaziert mit den Tieren.',
    'Ihr kommt als Familie, die ein Tier adoptieren möchte. Das Kind berät: Welches Tier passt zu euch?',
    'Füllt einen Adoptionsschein aus und versprecht, gut zu sorgen.',
  ],
  learn: 'Verantwortung für Tiere und Gespräche führen.',
})
