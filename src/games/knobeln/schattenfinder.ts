import { defineGame } from '../types'

export default defineGame({
  id: 'schattenfinder',
  title: 'Schatten-Finder',
  emoji: '🌑',
  category: 'knobeln',
  minAge: 2,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 470,
  steps: [
    'Wählt oben das Alter. Die Aufgaben passen sich danach von selbst an.',
    'Oben ist ein Bild. Tippt den Schatten an, der genau dazu passt.',
    'Mit 5 Jahren sehen sich die Schatten sehr ähnlich: Schaut auf Ohren, Schwänze und Spitzen.',
    'Ab 6 Jahren sind die Schatten gedreht. Der Tipp 💡 blendet einen falschen aus.',
  ],
  learn: 'Formen genau vergleichen und in Gedanken drehen.',
  adultNote:
    'Ein Spiel am Bildschirm: Danach macht ihr mit einer Taschenlampe echte Schatten.',
  tool: 'shadow',
  realGame: 'schattenraetsel',
})
