import { defineGame } from '../types'

export default defineGame({
  id: 'nassinnass',
  title: 'Nass-in-Nass-Malen',
  emoji: '🌈',
  category: 'malen',
  minAge: 3,
  minutes: 15,
  items: ['Papier', 'Farbe', 'Pinsel', 'Schwamm', 'Wasser'],
  tags: ['allein', 'leise'],
  order: 450,
  steps: [
    'Macht ein dickes Blatt mit einem Schwamm ganz nass.',
    'Taucht den Pinsel in flüssige Farbe und setzt sie auf das nasse Papier.',
    'Die Farben fliessen ineinander und bilden weiche Wolken.',
    'Welche neuen Farben entstehen, wo sie sich treffen?',
  ],
  learn: 'Farben ohne festen Plan erleben und Ruhe finden.',
})
