import { defineGame } from '../types'

export default defineGame({
  id: 'eichhoernchen',
  title: 'Eichhörnchen-Vorrat',
  emoji: '🐿️',
  category: 'draussen',
  minAge: 4,
  minutes: 20,
  items: [],
  tags: ['gruppe'],
  seasons: ['herbst'],
  order: 750,
  steps: [
    'Jedes Kind sammelt zehn Nüsse, Zapfen oder Kastanien.',
    'Wie ein Eichhörnchen versteckt es seinen Vorrat an verschiedenen Stellen in einem abgegrenzten Bereich.',
    'Dann wird gespielt, gerannt, gegessen – fünf Minuten Pause.',
    'Jetzt muss jeder seinen Vorrat wiederfinden. Wie viele findet ihr?',
  ],
  learn: 'Gedächtnis und Orientierung.',
})
