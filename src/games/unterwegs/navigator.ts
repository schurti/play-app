import { defineGame } from '../types'

export default defineGame({
  id: 'navigator',
  title: 'Kleiner Navigator',
  emoji: '🗺️',
  category: 'unterwegs',
  minAge: 5,
  minutes: 30,
  items: ['Papier', 'Stifte'],
  tags: ['allein'],
  order: 240,
  steps: [
    'Druckt eine Karte oder zeichnet den Weg zur Grossmutter, zum Spielplatz oder zum Bahnhof.',
    'Das Kind hält die Karte und zeigt bei jeder Kreuzung, wo es langgeht.',
    'Markiert unterwegs Orientierungspunkte: Brunnen, Kirche, Bäckerei.',
    'Auf dem Rückweg führt das Kind ganz allein.',
  ],
  learn: 'Karten lesen und sich orientieren.',
})
