import { defineGame } from '../types'

export default defineGame({
  id: 'rutschbahn',
  title: 'Wasser-Rutschbahn',
  emoji: '🛝',
  category: 'wasser',
  minAge: 4,
  minutes: 30,
  items: ['Wasser', 'Spülmittel'],
  tags: ['gruppe'],
  place: 'draussen',
  seasons: ['sommer'],
  order: 290,
  steps: [
    'Legt eine grosse Plastikfolie auf eine leicht abfallende Wiese.',
    'Macht sie mit dem Gartenschlauch nass und gebt ein paar Tropfen Spülmittel darauf.',
    'Nehmt Anlauf und rutscht auf dem Bauch oder Po hinunter.',
    'Wer rutscht am weitesten?',
  ],
  learn: 'Mut, Spass und Körpergefühl.',
  adultNote: 'Den Untergrund vorher nach Steinen und Ästen absuchen.',
})
