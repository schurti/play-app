import { defineGame } from '../types'

export default defineGame({
  id: 'zahlenbilder',
  title: 'Zahlen werden Tiere',
  emoji: '🦢',
  category: 'papier',
  minAge: 4,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 370,
  steps: [
    'Schreibt grosse Ziffern auf ein Blatt: 2, 3, 6, 8.',
    'Was könnte daraus werden? Aus der 2 wird ein Schwan, aus der 8 ein Schneemann, aus der 3 ein Vogel.',
    'Das Kind malt die Ziffern zu Bildern aus.',
    'Ratet bei den Bildern der anderen: Welche Zahl versteckt sich darin?',
  ],
  learn: 'Ziffern einprägen und kreativ umgestalten.',
})
