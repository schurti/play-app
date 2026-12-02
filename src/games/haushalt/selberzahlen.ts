import { defineGame } from '../types'

export default defineGame({
  id: 'selberzahlen',
  title: 'Selber bezahlen',
  emoji: '🛍️',
  category: 'haushalt',
  minAge: 5,
  minutes: 20,
  items: ['Münzen'],
  tags: ['allein'],
  order: 260,
  steps: [
    'Gebt dem Kind beim Bäcker oder am Kiosk genug Geld für eine Sache.',
    'Es sagt selbst, was es möchte, bezahlt und wartet auf das Rückgeld.',
    'Zählt das Rückgeld zusammen nach: Stimmt es?',
    'Nächstes Mal: einen kleinen Einkauf mit zwei Sachen.',
  ],
  learn: 'Umgang mit Geld und Mut, selbst zu sprechen.',
})
