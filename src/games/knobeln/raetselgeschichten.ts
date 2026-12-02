import { defineGame } from '../types'

export default defineGame({
  id: 'raetselgeschichten',
  title: 'Rätsel-Geschichten',
  emoji: '🧐',
  category: 'knobeln',
  minAge: 6,
  minutes: 15,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 330,
  steps: [
    'Ihr erzählt eine rätselhafte Situation: „Ein Mann geht im Regen spazieren, ohne Schirm und Hut. Kein Haar auf seinem Kopf wird nass. Warum?“',
    'Die Kinder dürfen nur Fragen stellen, die man mit Ja oder Nein beantworten kann.',
    'Schritt für Schritt kommen sie auf die Lösung (Er hat eine Glatze!).',
    'Mit der Zeit erfinden die Kinder eigene Rätsel.',
  ],
  learn: 'Gezielt fragen und Möglichkeiten ausschliessen.',
})
