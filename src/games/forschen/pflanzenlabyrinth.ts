import { defineGame } from '../types'

export default defineGame({
  id: 'pflanzenlabyrinth',
  title: 'Bohnen-Labyrinth',
  emoji: '🌱',
  category: 'forschen',
  minAge: 5,
  minutes: 20,
  items: ['Karton', 'Bohnen', 'Becher', 'Klebeband'],
  tags: ['allein'],
  order: 620,
  steps: [
    'Pflanzt eine Bohne in einen Becher mit Erde.',
    'Baut in einen Schuhkarton Zwischenwände mit Löchern und schneidet oben in eine Ecke ein Loch.',
    'Stellt den Becher in die andere Ecke und schliesst den Deckel.',
    'Schaut alle paar Tage hinein und giesst: Die Pflanze findet den Weg zum Licht!',
  ],
  learn: 'Pflanzen wachsen dem Licht entgegen.',
})
