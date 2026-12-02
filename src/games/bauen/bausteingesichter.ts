import { defineGame } from '../types'

export default defineGame({
  id: 'bausteingesichter',
  title: 'Bausteine-Gesichter',
  emoji: '😊',
  category: 'bauen',
  minAge: 3,
  minutes: 15,
  items: ['Bausteine', 'Duplo'],
  tags: ['allein', 'leise'],
  order: 330,
  steps: [
    'Legt Bausteine flach auf den Tisch und formt daraus Gesichter.',
    'Fröhlich, traurig, wütend, überrascht – was muss man ändern?',
    'Baut auch Tiere, Häuser oder Buchstaben flach.',
    'Fotografiert die Bilder und ratet, was gemeint ist.',
  ],
  learn: 'Formen legen und Gefühle in Gesichtern erkennen.',
})
