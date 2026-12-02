import { defineGame } from '../types'

export default defineGame({
  id: 'woherkommts',
  title: 'Woher kommt das?',
  emoji: '🌍',
  category: 'lernen',
  minAge: 5,
  minutes: 15,
  items: ['Obst', 'Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 930,
  steps: [
    'Sucht in der Küche nach Sachen mit Herkunftsland: Banane, Kaffee, Reis, Äpfel, Schokolade.',
    'Lest das Etikett gemeinsam: Wo kommt es her?',
    'Sucht das Land auf einer Weltkarte, einem Globus oder im Atlas.',
    'Malt eine Karte und klebt kleine Zeichnungen der Lebensmittel an die richtigen Orte.',
  ],
  learn: 'Länder, Kontinente und weite Wege des Essens kennenlernen.',
})
