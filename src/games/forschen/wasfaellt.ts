import { defineGame } from '../types'

export default defineGame({
  id: 'wasfaellt',
  title: 'Was fällt schneller?',
  emoji: '🪶',
  category: 'forschen',
  minAge: 4,
  minutes: 10,
  items: ['Papier', 'Ball', 'Watte'],
  tags: ['allein', 'gruppe'],
  order: 640,
  steps: [
    'Haltet zwei Dinge auf gleicher Höhe: einen Ball und ein Blatt Papier.',
    'Lasst beide gleichzeitig los. Was landet zuerst?',
    'Knüllt das Papier jetzt zu einer Kugel. Und jetzt?',
    'Probiert viele Paare: Feder und Stein, Watte und Bohne.',
  ],
  learn: 'Luftwiderstand und Schwerkraft verstehen.',
})
