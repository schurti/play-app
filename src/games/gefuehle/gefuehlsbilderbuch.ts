import { defineGame } from '../types'

export default defineGame({
  id: 'gefuehlsbilderbuch',
  title: 'Wie fühlt sich die Figur?',
  emoji: '📖',
  category: 'gefuehle',
  minAge: 3,
  minutes: 15,
  items: ['Bücher'],
  tags: ['gruppe', 'leise'],
  order: 210,
  steps: [
    'Lest ein Bilderbuch zusammen und haltet bei spannenden Stellen an.',
    'Fragt: Wie fühlt sich die Figur gerade? Woran siehst du das?',
    'Was würdest du an ihrer Stelle tun? Was könnte ihr helfen?',
    'Ratet, wie die Geschichte weitergeht, und lest dann weiter.',
  ],
  learn: 'Gefühle bei anderen erkennen und Mitgefühl entwickeln.',
})
