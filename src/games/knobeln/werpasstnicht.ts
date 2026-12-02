import { defineGame } from '../types'

export default defineGame({
  id: 'werpasstnicht',
  title: 'Wer passt nicht dazu?',
  emoji: '🦒',
  category: 'knobeln',
  minAge: 3,
  minutes: 10,
  items: ['Obst', 'Löffel', 'Socken', 'Spielzeugauto'],
  tags: ['gruppe', 'leise'],
  order: 220,
  steps: [
    'Legt vier Dinge hin, von denen drei zusammengehören: Apfel, Banane, Birne, Socke.',
    'Das Kind findet das eine, das nicht passt, und erklärt warum.',
    'Knifflig: Gibt es manchmal mehrere richtige Antworten? Apfel, Ball, Orange, Banane – rund oder Frucht?',
    'Jetzt legt das Kind ein Rätsel für euch.',
  ],
  learn: 'Kategorien bilden und begründen.',
})
