import { defineGame } from '../types'

export default defineGame({
  id: 'baerenjagd',
  title: 'Wir gehen auf Bärenjagd',
  emoji: '🐻',
  category: 'bewegung',
  minAge: 3,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 570,
  steps: [
    'Alle sitzen im Kreis und patschen auf die Oberschenkel: Das sind die Schritte.',
    'Eine Person spricht vor, alle sprechen nach: „Wir gehen auf Bärenjagd! Wir haben keine Angst!“',
    'Unterwegs kommen Hindernisse: hohes Gras (Hände reiben), Matsch (schmatzen), ein Fluss (schwimmen), eine Höhle (auf Zehenspitzen).',
    'In der Höhle – ein Bär! Alles ganz schnell rückwärts zurück und unter die Decke.',
  ],
  learn: 'Rhythmus, Sprache und Spannung mit Bewegung verbinden.',
})
