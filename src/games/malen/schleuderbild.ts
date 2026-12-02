import { defineGame } from '../types'

export default defineGame({
  id: 'schleuderbild',
  title: 'Salatschleuder-Bild',
  emoji: '🥗',
  category: 'malen',
  minAge: 3,
  minutes: 15,
  items: ['Papier', 'Farbe'],
  tags: ['allein', 'gruppe'],
  order: 550,
  steps: [
    'Legt ein rundes Stück Papier in eine Salatschleuder.',
    'Tropft ein paar Kleckse flüssige Farbe darauf.',
    'Deckel zu und schleudern! Je schneller, desto wilder.',
    'Aufmachen und staunen. Mit neuen Farben nochmals drehen.',
  ],
  learn: 'Kraft, Schwung und Farbspritzer erleben.',
})
