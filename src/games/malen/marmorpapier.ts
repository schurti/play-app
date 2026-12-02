import { defineGame } from '../types'

export default defineGame({
  id: 'marmorpapier',
  title: 'Marmor-Papier',
  emoji: '🌀',
  category: 'malen',
  minAge: 4,
  minutes: 20,
  items: ['Rasierschaum', 'Farbe', 'Papier', 'Teller'],
  tags: ['allein'],
  order: 330,
  steps: [
    'Sprüht Rasierschaum auf ein Tablett oder einen grossen Teller und streicht ihn glatt.',
    'Tropft verschiedene Farben darauf und zieht mit einem Stäbchen Schlieren hindurch.',
    'Drückt ein Blatt Papier sanft darauf und hebt es wieder ab.',
    'Schaum mit einem Karton abstreifen – darunter ist ein marmoriertes Muster.',
  ],
  learn: 'Muster entstehen lassen und Farben verbinden.',
})
