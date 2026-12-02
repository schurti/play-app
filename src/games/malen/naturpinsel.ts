import { defineGame } from '../types'

export default defineGame({
  id: 'naturpinsel',
  title: 'Natur-Pinsel',
  emoji: '🌿',
  category: 'malen',
  minAge: 3,
  minutes: 25,
  items: ['Farbe', 'Papier', 'Schnur'],
  tags: ['allein'],
  place: 'beides',
  order: 340,
  steps: [
    'Sammelt draussen Zweige, Gräser, Federn, Tannennadeln und Blätter.',
    'Bindet sie mit Schnur an Stöckchen fest – jeder Pinsel ist anders.',
    'Taucht die Natur-Pinsel in Farbe und probiert sie aus.',
    'Welcher macht Striche, welcher Tupfen, welcher Muster?',
  ],
  learn: 'Verschiedene Spuren entdecken und Natur gestalten.',
})
