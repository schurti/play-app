import { defineGame } from '../types'

export default defineGame({
  id: 'familienkalender',
  title: 'Familien-Kalender',
  emoji: '📅',
  category: 'papier',
  minAge: 5,
  minutes: 40,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 550,
  steps: [
    'Macht für jeden Monat ein Blatt.',
    'Das Kind malt zu jedem Monat ein Bild: Schnee, Blumen, Badi, Laub.',
    'Tragt Geburtstage, Feiertage und Ferien ein.',
    'Hängt den Kalender auf und streicht jeden Tag ab.',
  ],
  learn: 'Zeit, Monate und Familienereignisse sichtbar machen.',
})
