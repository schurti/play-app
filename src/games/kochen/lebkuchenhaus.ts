import { defineGame } from '../types'

export default defineGame({
  id: 'lebkuchenhaus',
  title: 'Lebkuchen-Haus',
  emoji: '🏠',
  category: 'kochen',
  minAge: 4,
  minutes: 60,
  items: ['Teller'],
  tags: ['gruppe'],
  seasons: ['winter'],
  occasions: ['advent'],
  order: 340,
  steps: [
    'Backt oder kauft Lebkuchen-Platten für Wände und Dach.',
    'Rührt Zuckerguss aus Puderzucker und Eiweiss.',
    'Klebt die Wände mit Zuckerguss zusammen und lasst sie trocknen.',
    'Verziert das Haus mit Süssigkeiten, Mandeln und „Schnee“ aus Puderzucker.',
  ],
  learn: 'Bauen, Verzieren und weihnachtliche Vorfreude.',
})
