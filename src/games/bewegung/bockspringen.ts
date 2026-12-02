import { defineGame } from '../types'

export default defineGame({
  id: 'bockspringen',
  title: 'Bockspringen',
  emoji: '🐐',
  category: 'bewegung',
  minAge: 5,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  place: 'beides',
  order: 890,
  steps: [
    'Ein Kind macht sich zum Bock: Es beugt sich vor und stützt die Hände auf die Knie, den Kopf eingezogen.',
    'Die anderen nehmen Anlauf, stützen die Hände auf den Rücken und springen mit gegrätschten Beinen drüber.',
    'Wer gesprungen ist, wird gleich der nächste Bock.',
    'So entsteht eine Bock-Reihe quer durch den Garten.',
  ],
  learn: 'Sprungkraft und Mut.',
})
