import { defineGame } from '../types'

export default defineGame({
  id: 'geocaching',
  title: 'Geocaching',
  emoji: '🧭',
  category: 'draussen',
  minAge: 6,
  minutes: 60,
  items: ['Handy', 'Stifte'],
  tags: ['gruppe'],
  order: 570,
  steps: [
    'Installiert eine Geocaching-App und sucht einen einfachen Cache in eurer Nähe.',
    'Das Kind schaut auf die Karte und führt die Familie in die richtige Richtung.',
    'In der Nähe des Ziels sucht ihr genau: unter Steinen, in Baumlöchern, hinter Schildern.',
    'Gefunden? Tragt euch ins Logbuch ein und legt den Schatz wieder zurück.',
  ],
  learn: 'Karten lesen, Orientierung und Ausdauer beim Wandern.',
})
