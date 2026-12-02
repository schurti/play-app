import { defineGame } from '../types'

export default defineGame({
  id: 'stillleben',
  title: 'Obst-Stillleben',
  emoji: '🍐',
  category: 'malen',
  minAge: 5,
  minutes: 20,
  items: ['Obst', 'Teller', 'Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 410,
  steps: [
    'Legt Früchte schön auf einen Teller: einen Apfel, eine Banane, eine Birne.',
    'Das Kind betrachtet sie genau: Wo ist es hell, wo dunkel? Welche Farben stecken im Apfel?',
    'Dann zeichnet es den Teller ab.',
    'Zum Schluss darf das Stillleben gegessen werden.',
  ],
  learn: 'Genau hinschauen und abzeichnen.',
})
