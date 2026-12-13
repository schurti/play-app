import { defineGame } from '../types'

export default defineGame({
  id: 'tagesuhr',
  title: 'Tages-Uhr',
  emoji: '🕐',
  category: 'lernen',
  minAge: 2,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 1110,
  steps: [
    'Wählt oben das Alter. Die Aufgaben passen sich danach von selbst an.',
    'Die Kleinsten sagen, wann etwas passiert: am Morgen, am Mittag oder in der Nacht?',
    'Mit 4 Jahren tippt ihr die Bilder des Tages der Reihe nach an.',
    'Ab 5 Jahren lest ihr die Uhr und stellt die Zeiger, ab 6 Jahren auch halb und Viertel.',
  ],
  learn: 'Tageszeiten und Tagesablauf verstehen und die Uhr lesen.',
  adultNote:
    'Ein Spiel am Bildschirm: Danach bastelt ihr eine Uhr aus einem Pappteller.',
  tool: 'clock',
  realGame: 'telleruhr',
})
