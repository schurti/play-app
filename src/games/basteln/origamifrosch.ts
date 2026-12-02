import { defineGame } from '../types'

export default defineGame({
  id: 'origamifrosch',
  title: 'Hüpfender Papier-Frosch',
  emoji: '🐸',
  category: 'basteln',
  minAge: 5,
  minutes: 20,
  items: ['Papier'],
  tags: ['allein', 'gruppe'],
  order: 480,
  steps: [
    'Faltet einen Origami-Frosch aus einem Stück Papier. Eine einfache Anleitung findet ihr in Büchern oder Videos.',
    'Malt ihm Augen auf.',
    'Drückt hinten auf seinen Rücken und lasst den Finger abrutschen: Der Frosch springt!',
    'Veranstaltet ein Frosch-Weitsprung-Turnier.',
  ],
  learn: 'Genau falten und einer Anleitung folgen.',
})
