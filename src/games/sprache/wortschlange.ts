import { defineGame } from '../types'

export default defineGame({
  id: 'wortschlange',
  title: 'Wort-Schlange',
  emoji: '🐍',
  category: 'sprache',
  minAge: 5,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 360,
  steps: [
    'Startet mit einem zusammengesetzten Wort: Haus-Tür.',
    'Die nächste Person nimmt den zweiten Teil und baut ein neues Wort: Tür-Schloss.',
    'Dann: Schloss-Garten, Garten-Zwerg, Zwergen-Mütze …',
    'Wie lang wird die Schlange, bevor niemandem mehr etwas einfällt?',
  ],
  learn: 'Zusammengesetzte Wörter verstehen und bilden.',
})
