import { defineGame } from '../types'

export default defineGame({
  id: 'kratzbild',
  title: 'Kratz-Bild',
  emoji: '🎆',
  category: 'malen',
  minAge: 5,
  minutes: 30,
  items: ['Papier', 'Stifte', 'Farbe', 'Pinsel', 'Spülmittel'],
  tags: ['allein', 'leise'],
  order: 420,
  steps: [
    'Malt ein Blatt mit Wachsmalkreiden in bunten Flächen ganz voll.',
    'Mischt schwarze Farbe mit einem Tropfen Spülmittel und streicht alles schwarz an. Trocknen lassen.',
    'Mit einem Holzstäbchen oder einer Büroklammer kratzt das Kind ein Bild in das Schwarz.',
    'Darunter leuchten die Farben hervor – wie ein Feuerwerk in der Nacht.',
  ],
  learn: 'Feinmotorik und überraschende Farbwirkungen.',
})
