import { defineGame } from '../types'

export default defineGame({
  id: 'postkarte',
  title: 'Ferien-Postkarte',
  emoji: '📮',
  category: 'unterwegs',
  minAge: 4,
  minutes: 20,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 370,
  steps: [
    'Kauft am Ferienort eine Postkarte oder malt selbst eine.',
    'Das Kind diktiert oder schreibt, was es erlebt hat.',
    'Es klebt die Briefmarke auf und schreibt (mit Hilfe) die Adresse.',
    'Werft die Karte gemeinsam in einen Briefkasten. Wann kommt sie an?',
  ],
  learn: 'Schreiben, Erinnern und Freude schenken.',
})
