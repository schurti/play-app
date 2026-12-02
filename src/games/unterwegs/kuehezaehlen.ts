import { defineGame } from '../types'

export default defineGame({
  id: 'kuehezaehlen',
  title: 'Kühe zählen',
  emoji: '🐄',
  category: 'unterwegs',
  minAge: 4,
  minutes: 30,
  items: [],
  tags: ['gruppe'],
  order: 220,
  steps: [
    'Jeder schaut auf seiner Seite aus dem Fenster.',
    'Zählt alle Kühe, die ihr seht. Bei einer Herde dürft ihr schätzen.',
    'Kommt ein Pferd, gibt es fünf Extrapunkte. Bei einem Traktor zehn!',
    'Wer hat am Ziel die meisten Kühe?',
  ],
  learn: 'Zählen, Schätzen und aufmerksam schauen.',
})
