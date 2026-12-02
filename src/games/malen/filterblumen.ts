import { defineGame } from '../types'

export default defineGame({
  id: 'filterblumen',
  title: 'Küchenpapier-Blumen',
  emoji: '🌸',
  category: 'malen',
  minAge: 3,
  minutes: 20,
  items: ['Küchenpapier', 'Stifte', 'Wasser', 'Klammern'],
  tags: ['allein', 'leise'],
  order: 300,
  steps: [
    'Malt mit Filzstiften Kreise und Punkte auf ein Stück Küchenpapier oder einen Kaffeefilter.',
    'Tropft mit einem Löffel oder den Fingern Wasser darauf.',
    'Schaut zu, wie die Farben auslaufen und sich mischen.',
    'Trocknen lassen, in der Mitte zusammendrücken und mit einer Klammer als Blume festmachen.',
  ],
  learn: 'Farben fliessen lassen und Formen gestalten.',
})
