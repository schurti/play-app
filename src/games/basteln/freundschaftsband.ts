import { defineGame } from '../types'

export default defineGame({
  id: 'freundschaftsband',
  title: 'Freundschafts-Bändeli',
  emoji: '🤝',
  category: 'basteln',
  minAge: 6,
  minutes: 30,
  items: ['Wolle', 'Klebeband'],
  tags: ['allein', 'leise'],
  order: 460,
  steps: [
    'Schneidet drei Fäden in verschiedenen Farben, gleich lang. Knotet sie oben zusammen.',
    'Klebt den Knoten am Tisch fest.',
    'Flechtet: Linker Faden über den mittleren, rechter Faden über den mittleren – immer abwechselnd.',
    'Ist das Band lang genug, verknotet es und schenkt es einem Freund.',
  ],
  learn: 'Flechten lernen und Freundschaft zeigen.',
})
