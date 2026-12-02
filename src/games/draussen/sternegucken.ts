import { defineGame } from '../types'

export default defineGame({
  id: 'sternegucken',
  title: 'Sterne gucken',
  emoji: '⭐',
  category: 'draussen',
  minAge: 4,
  minutes: 20,
  items: ['Decke', 'Taschenlampe'],
  tags: ['gruppe', 'leise'],
  seasons: ['herbst', 'winter'],
  order: 400,
  steps: [
    'Geht an einem klaren Abend nach draussen, möglichst weg von hellen Lampen.',
    'Legt euch auf eine Decke und schaut nach oben. Die Augen brauchen ein paar Minuten, um sich zu gewöhnen.',
    'Sucht den Grossen Wagen, den Mond und helle Planeten.',
    'Erfindet eigene Sternbilder: Seht ihr einen Hasen oder ein Velo?',
  ],
  learn: 'Staunen über den Himmel und erstes Wissen über Sterne.',
})
