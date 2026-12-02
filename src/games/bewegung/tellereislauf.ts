import { defineGame } from '../types'

export default defineGame({
  id: 'tellereislauf',
  title: 'Teller-Eislaufen',
  emoji: '⛸️',
  category: 'bewegung',
  minAge: 4,
  minutes: 10,
  items: ['Teller'],
  tags: ['allein', 'gruppe'],
  order: 680,
  steps: [
    'Stellt euch auf einem Teppich mit beiden Füssen auf je einen Papierteller oder ein Stück Karton.',
    'Gleitet wie beim Eislaufen durch das Zimmer: schieben, gleiten, schieben.',
    'Probiert Pirouetten und Rückwärtsfahren.',
    'Mit Musik wird es eine Eisshow.',
  ],
  learn: 'Gleichgewicht, Beinkraft und Gleitbewegungen.',
  adultNote: 'Nur auf Teppich spielen, auf glatten Böden wird es zu rutschig.',
})
