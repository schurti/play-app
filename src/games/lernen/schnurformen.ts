import { defineGame } from '../types'

export default defineGame({
  id: 'schnurformen',
  title: 'Schnur-Formen',
  emoji: '🔺',
  category: 'lernen',
  minAge: 4,
  minutes: 10,
  items: ['Schnur'],
  tags: ['gruppe'],
  order: 700,
  steps: [
    'Legt mit einer langen Schnur einen Kreis auf den Boden.',
    'Nun ein Dreieck: Drei Kinder (oder Kind und Erwachsene) halten je eine Ecke.',
    'Viereck, Rechteck, Stern: Wie viele Ecken braucht es? Wie viele Leute?',
    'Zum Schluss: Alle stehen in die Form, die ihr ausruft.',
  ],
  learn: 'Formen über Ecken und Seiten verstehen.',
})
