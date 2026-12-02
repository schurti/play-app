import { defineGame } from '../types'

export default defineGame({
  id: 'wasserrad',
  title: 'Wasserrad',
  emoji: '🎡',
  category: 'wasser',
  minAge: 5,
  minutes: 30,
  items: ['Karton', 'Becher', 'PET-Flasche', 'Wasser'],
  tags: ['gruppe'],
  order: 250,
  steps: [
    'Schneidet einen Kreis aus festem Karton und steckt kleine Becher oder Kartonschaufeln rundherum.',
    'Steckt in die Mitte einen Holzspiess als Achse.',
    'Haltet das Rad unter den Wasserhahn oder giesst Wasser aus einer Flasche darauf.',
    'Es dreht sich! Was passiert mit mehr oder weniger Wasser?',
  ],
  learn: 'Wasserkraft und einfache Technik verstehen.',
})
