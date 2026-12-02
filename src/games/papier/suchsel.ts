import { defineGame } from '../types'

export default defineGame({
  id: 'suchsel',
  title: 'Wörter-Suchsel',
  emoji: '🔍',
  category: 'papier',
  minAge: 6,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 350,
  steps: [
    'Zeichnet ein Gitter mit 8 mal 8 Kästchen.',
    'Versteckt darin waagrecht und senkrecht kurze Wörter: MAMA, AUTO, KATZE.',
    'Füllt die leeren Kästchen mit zufälligen Buchstaben.',
    'Das Kind sucht die Wörter und kreist sie ein. Daneben steht eine Liste mit Bildern als Hilfe.',
  ],
  learn: 'Buchstabenfolgen erkennen und lesen.',
})
