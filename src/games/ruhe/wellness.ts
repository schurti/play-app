import { defineGame } from '../types'

export default defineGame({
  id: 'wellness',
  title: 'Kinder-Wellness',
  emoji: '🛁',
  category: 'ruhe',
  minAge: 3,
  minutes: 30,
  items: ['Schüssel', 'Wasser', 'Handtuch', 'Obst'],
  tags: ['gruppe', 'leise'],
  order: 410,
  steps: [
    'Füllt eine Schüssel mit warmem Wasser für ein Fussbad und legt ein Handtuch bereit.',
    'Legt Gurkenscheiben auf die Augen und ruhige Musik auf.',
    'Massiert euch gegenseitig die Füsse oder die Schultern.',
    'Zum Schluss gibt es eine Schale Früchte und ein Glas Wasser mit Zitrone.',
  ],
  learn: 'Sich etwas Gutes tun und zur Ruhe kommen.',
})
