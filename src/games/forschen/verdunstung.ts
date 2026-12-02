import { defineGame } from '../types'

export default defineGame({
  id: 'verdunstung',
  title: 'Wo ist das Wasser hin?',
  emoji: '💧',
  category: 'forschen',
  minAge: 4,
  minutes: 10,
  items: ['Gläser', 'Wasser', 'Stifte', 'Klebeband'],
  tags: ['allein'],
  order: 510,
  steps: [
    'Füllt zwei gleiche Gläser mit Wasser und markiert den Wasserstand mit Klebeband.',
    'Stellt eines an die Sonne oder Heizung, das andere an einen kühlen Ort.',
    'Markiert jeden Tag den neuen Wasserstand.',
    'Wohin verschwindet das Wasser? Wo ging es schneller?',
  ],
  learn: 'Verdunstung und Wärme beobachten.',
})
