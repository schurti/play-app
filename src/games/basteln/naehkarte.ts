import { defineGame } from '../types'

export default defineGame({
  id: 'naehkarte',
  title: 'Nähen auf Karton',
  emoji: '📌',
  category: 'basteln',
  minAge: 4,
  minutes: 20,
  items: ['Karton', 'Wolle', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 570,
  steps: [
    'Zeichnet eine einfache Form auf Karton: ein Herz, einen Fisch, einen Stern.',
    'Stecht rundherum Löcher im Abstand von einem Finger.',
    'Das Kind fädelt mit einer stumpfen Nadel oder einem Stück Wolle mit Klebeband-Spitze durch die Löcher.',
    'Oben, unten, oben, unten – bis die Form umrandet ist.',
  ],
  learn: 'Vorbereitung aufs Nähen und Auge-Hand-Koordination.',
})
