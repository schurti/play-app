import { defineGame } from '../types'

export default defineGame({
  id: 'leuchtbilder',
  title: 'Leuchtende Fenster-Bilder',
  emoji: '🌅',
  category: 'malen',
  minAge: 4,
  minutes: 20,
  items: ['Backpapier', 'Stifte', 'Öl', 'Küchenpapier'],
  tags: ['allein', 'leise'],
  order: 510,
  steps: [
    'Malt mit Filzstiften ein buntes Bild auf Backpapier.',
    'Tupft mit Küchenpapier etwas Speiseöl über das ganze Bild.',
    'Das Papier wird durchscheinend wie Glas.',
    'Hängt das Bild ans Fenster – die Sonne bringt es zum Leuchten.',
  ],
  learn: 'Licht und Farbe kombinieren.',
})
