import { defineGame } from '../types'

export default defineGame({
  id: 'ankunftschaetzen',
  title: 'Wann sind wir da?',
  emoji: '⏱️',
  category: 'unterwegs',
  minAge: 5,
  minutes: 5,
  items: ['Handy'],
  tags: ['gruppe'],
  order: 230,
  steps: [
    'Zu Beginn der Fahrt schätzt jeder: Wann kommen wir an? Wie viele Minuten dauert es?',
    'Schreibt die Schätzungen ins Handy.',
    'Unterwegs dürft ihr auf Schilder schauen: Wie viele Kilometer sind es noch?',
    'Am Ziel vergleicht ihr. Wer lag am nächsten?',
  ],
  learn: 'Zeit und Strecken einschätzen.',
})
