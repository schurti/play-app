import { defineGame } from '../types'

export default defineGame({
  id: 'umrissfuellen',
  title: 'Umriss füllen',
  emoji: '🟦',
  category: 'knobeln',
  minAge: 4,
  minutes: 15,
  items: ['Papier', 'Stifte', 'Bausteine'],
  tags: ['allein', 'leise'],
  order: 350,
  steps: [
    'Zeichnet auf ein Blatt eine einfache Form: ein Haus, einen Fisch, ein grosses L.',
    'Das Kind füllt die Form ganz mit Bausteinen aus – ohne Lücken und ohne über den Rand zu bauen.',
    'Wie viele Steine hat es gebraucht? Geht es auch mit weniger?',
    'Dann zeichnet das Kind eine Form für euch.',
  ],
  learn: 'Flächen und Formen räumlich erfassen.',
})
