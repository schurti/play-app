import { defineGame } from '../types'

export default defineGame({
  id: 'weltmusik',
  title: 'Musik aus aller Welt',
  emoji: '🌍',
  category: 'musik',
  minAge: 3,
  minutes: 20,
  items: ['Handy'],
  tags: ['gruppe'],
  order: 420,
  steps: [
    'Hört euch Musik aus verschiedenen Ländern an: Samba aus Brasilien, Ländler aus der Schweiz, Bollywood aus Indien, Trommeln aus Westafrika.',
    'Tanzt dazu, wie es sich richtig anfühlt.',
    'Sucht das Land auf einer Karte oder einem Globus.',
    'Welche Musik gefällt euch am besten? Warum?',
  ],
  learn: 'Offenheit für andere Kulturen und Musikstile.',
})
