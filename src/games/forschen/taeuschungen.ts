import { defineGame } from '../types'

export default defineGame({
  id: 'taeuschungen',
  title: 'Augen-Tricks',
  emoji: '👁️',
  category: 'forschen',
  minAge: 5,
  minutes: 20,
  items: ['Papier', 'Stifte', 'Karton', 'Schnur'],
  tags: ['gruppe'],
  order: 600,
  steps: [
    'Haltet zwei Zeigefinger vor die Augen, Spitzen gegeneinander, und schaut in die Ferne: Ein Würstchen schwebt zwischen den Fingern!',
    'Zeichnet auf eine Kartonscheibe vorne einen Vogel, hinten einen Käfig. Dreht sie schnell an Schnüren: Der Vogel sitzt im Käfig.',
    'Rollt ein Blatt zu einer Röhre und haltet sie vor ein Auge, die andere Hand daneben: Ein Loch in der Hand!',
    'Warum lässt sich das Gehirn austricksen?',
  ],
  learn: 'Wahrnehmung hinterfragen und staunen.',
})
