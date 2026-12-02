import { defineGame } from '../types'

export default defineGame({
  id: 'mehlschneiden',
  title: 'Mehl-Schneiden',
  emoji: '🎂',
  category: 'party',
  minAge: 4,
  minutes: 15,
  items: ['Mehl', 'Teller', 'Münzen'],
  tags: ['gruppe'],
  order: 250,
  steps: [
    'Füllt eine Schüssel randvoll mit Mehl, drückt es fest und stürzt es auf einen Teller wie einen Kuchen.',
    'Legt oben eine Münze oder ein Gummibärchen darauf.',
    'Reihum schneidet jeder mit einem Messer ein Stück Mehl weg.',
    'Wer den Turm zum Einstürzen bringt, muss die Süssigkeit mit dem Mund aus dem Mehl holen!',
  ],
  learn: 'Vorsicht, Fingerspitzengefühl und Lachen.',
})
