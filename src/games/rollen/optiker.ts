import { defineGame } from '../types'

export default defineGame({
  id: 'optiker',
  title: 'Brillen-Laden',
  emoji: '👓',
  category: 'rollen',
  minAge: 4,
  minutes: 25,
  items: ['Karton', 'Stifte', 'Papier'],
  tags: ['gruppe'],
  order: 520,
  steps: [
    'Bastelt Brillen aus Karton in verschiedenen Formen und Farben.',
    'Malt eine Sehtafel mit Buchstaben oder Bildern, oben gross, unten klein.',
    'Das Kind ist Optiker und macht einen Sehtest: Kunde hält ein Auge zu und liest vor.',
    'Danach wird die passende Brille ausgesucht.',
  ],
  learn: 'Sehen, Lesen und ein Beruf im Rollenspiel.',
})
