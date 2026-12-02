import { defineGame } from '../types'

export default defineGame({
  id: 'glitzerbazillen',
  title: 'Glitzer-Bazillen',
  emoji: '🧼',
  category: 'lernen',
  minAge: 3,
  minutes: 10,
  items: ['Wasser'],
  tags: ['gruppe'],
  order: 870,
  steps: [
    'Streut etwas Glitzer oder Mehl auf die Hände eines Kindes: Das sind die „Bazillen“.',
    'Das Kind gibt allen die Hand und berührt Türgriffe. Wo überall sind jetzt Bazillen?',
    'Wascht die Hände zuerst nur mit Wasser – geht nicht ganz weg!',
    'Dann mit Seife, 20 Sekunden lang, während ihr „Happy Birthday“ zweimal summt.',
  ],
  learn: 'Warum Händewaschen mit Seife wichtig ist.',
  adultNote: 'Glitzer lässt sich gut mit Klebeband von Oberflächen abnehmen.',
})
