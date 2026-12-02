import { defineGame } from '../types'

export default defineGame({
  id: 'escaperoom',
  title: 'Familien-Escape-Room',
  emoji: '🔑',
  category: 'knobeln',
  minAge: 6,
  minutes: 45,
  items: ['Papier', 'Stifte', 'Karton'],
  tags: ['gruppe'],
  order: 320,
  steps: [
    'Erwachsene verstecken einen Schatz in einer Schachtel und verschliessen sie mit einem Zahlenschloss oder einem Knoten.',
    'Die Zahl ist auf drei Rätsel verteilt: eine Rechenaufgabe, ein versteckter Zettel, ein Bilderrätsel.',
    'Jedes gelöste Rätsel führt zum nächsten Hinweis.',
    'Mit allen Ziffern öffnet ihr die Schachtel. Schafft ihr es in 30 Minuten?',
  ],
  learn: 'Zusammenarbeiten und verschiedene Rätsel verknüpfen.',
})
