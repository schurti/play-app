import { defineGame } from '../types'

export default defineGame({
  id: 'plankduell',
  title: 'Brett-Duell',
  emoji: '💪',
  category: 'bewegung',
  minAge: 6,
  minutes: 10,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 860,
  steps: [
    'Zwei Spieler gehen in den Unterarmstütz („Brett“) gegenüber.',
    'Zwischen ihnen liegt ein Blatt mit einem Spielfeld für Drei in einer Reihe.',
    'Sie spielen, während sie im Brett bleiben. Wer sich absetzen muss, hat verloren.',
    'Kinder dürfen auf den Knien abstützen.',
  ],
  learn: 'Rumpfkraft und Konzentration.',
})
