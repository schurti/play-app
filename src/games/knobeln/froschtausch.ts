import { defineGame } from '../types'

export default defineGame({
  id: 'froschtausch',
  title: 'Frosch-Tausch',
  emoji: '🐸',
  category: 'knobeln',
  minAge: 5,
  minutes: 15,
  items: ['Papier', 'Kuscheltier'],
  tags: ['gruppe'],
  order: 290,
  steps: [
    'Legt sieben Zettel in eine Reihe. Links stehen drei grüne Frösche (Kinder oder Kuscheltiere), rechts drei braune, in der Mitte ist ein Feld frei.',
    'Ziel: Die Gruppen sollen die Plätze tauschen.',
    'Regeln: Frösche gehen nur vorwärts – auf das freie Feld oder über genau einen anderen Frosch springen.',
    'Leichter mit nur je einem oder zwei Fröschen beginnen.',
  ],
  learn: 'Schritte planen und Lösungswege ausprobieren.',
})
