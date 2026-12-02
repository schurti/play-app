import { defineGame } from '../types'

export default defineGame({
  id: 'muenzenputzen',
  title: 'Münzen putzen',
  emoji: '🪙',
  category: 'forschen',
  minAge: 4,
  minutes: 20,
  items: ['Münzen', 'Essig & Natron', 'Salz', 'Becher'],
  tags: ['allein'],
  order: 450,
  steps: [
    'Sucht alte, dunkle Kupfermünzen (Rappen).',
    'Mischt in Bechern verschiedene Putzmittel: Essig mit Salz, Zitronensaft, Ketchup, Wasser.',
    'Legt in jeden Becher eine Münze für fünf Minuten.',
    'Welche glänzt am meisten? Vermutet zuerst und prüft dann.',
  ],
  learn: 'Vermutungen anstellen und sauber vergleichen.',
})
