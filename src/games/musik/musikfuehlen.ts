import { defineGame } from '../types'

export default defineGame({
  id: 'musikfuehlen',
  title: 'Musik fühlen',
  emoji: '🎈',
  category: 'musik',
  minAge: 3,
  minutes: 10,
  items: ['Ballon', 'Handy'],
  tags: ['allein', 'gruppe'],
  order: 440,
  steps: [
    'Blast einen Ballon auf und haltet ihn mit beiden Händen.',
    'Summt, singt oder sprecht direkt gegen den Ballon. Was spürt ihr in den Händen?',
    'Haltet ihn an einen Lautsprecher mit Musik: Bei tiefen Tönen vibriert er besonders.',
    'Erzählt von Menschen, die nicht hören können und Musik trotzdem fühlen.',
  ],
  learn: 'Schall als Schwingung erleben.',
})
