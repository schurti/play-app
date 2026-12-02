import { defineGame } from '../types'

export default defineGame({
  id: 'ersteraugust',
  title: 'Erster-August-Fest',
  emoji: '🏮',
  category: 'party',
  minAge: 3,
  minutes: 30,
  items: ['Papier', 'Leim', 'Schnur'],
  tags: ['gruppe'],
  seasons: ['sommer'],
  occasions: ['august'],
  order: 410,
  steps: [
    'Bastelt Lampions aus Papier: Ein Blatt falten, einschneiden, zu einer Röhre kleben.',
    'Hängt sie an eine Schnur und beleuchtet sie mit LED-Lichtern.',
    'Erzählt, warum die Schweiz am 1. August Geburtstag feiert.',
    'Macht einen Lampion-Umzug in der Dämmerung und singt ein Lied.',
  ],
  learn: 'Schweizer Feiertag und Traditionen kennenlernen.',
})
