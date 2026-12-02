import { defineGame } from '../types'

export default defineGame({
  id: 'wachsbild',
  title: 'Geheimes Wachs-Bild',
  emoji: '🕯️',
  category: 'malen',
  minAge: 3,
  minutes: 15,
  items: ['Papier', 'Farbe', 'Pinsel'],
  tags: ['allein', 'leise'],
  order: 290,
  steps: [
    'Malt mit einer weissen Wachsmalkreide oder einer Kerze ein Bild auf weisses Papier – fast unsichtbar!',
    'Gebt das Blatt dem Kind mit Wasserfarbe und einem dicken Pinsel.',
    'Es malt mit viel Wasser über das ganze Blatt.',
    'Wie von Zauberhand erscheint das versteckte Bild.',
  ],
  learn: 'Staunen über Wachs, das Wasser abstösst.',
})
