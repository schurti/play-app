import { defineGame } from '../types'

export default defineGame({
  id: 'linienkunst',
  title: 'Lineal-Kunst',
  emoji: '📐',
  category: 'papier',
  minAge: 5,
  minutes: 20,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 500,
  steps: [
    'Zeichnet mit einem Lineal zehn lange Linien quer über das Blatt, in alle Richtungen.',
    'Es entstehen viele kleine Felder.',
    'Malt die Felder aus: Nebeneinander dürfen nie zwei gleiche Farben sein.',
    'Schafft ihr es mit nur vier Farben?',
  ],
  learn: 'Flächen erkennen und planen.',
})
