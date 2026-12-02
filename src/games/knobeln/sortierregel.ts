import { defineGame } from '../types'

export default defineGame({
  id: 'sortierregel',
  title: 'Geheime Sortier-Regel',
  emoji: '🕵️',
  category: 'knobeln',
  minAge: 4,
  minutes: 15,
  items: ['Bausteine', 'Socken', 'Löffel'],
  tags: ['gruppe', 'leise'],
  order: 210,
  steps: [
    'Eine Person denkt sich heimlich eine Regel aus, zum Beispiel „alles, was rot ist“ oder „alles aus Holz“.',
    'Sie legt Dinge in zwei Haufen: passt zur Regel – passt nicht.',
    'Die anderen dürfen ein neues Ding bringen und fragen: „Auf welchen Haufen kommt das?“',
    'Wer die Regel errät, darf sich die nächste ausdenken.',
  ],
  learn: 'Merkmale vergleichen und Regeln erkennen.',
})
