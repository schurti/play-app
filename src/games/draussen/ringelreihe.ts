import { defineGame } from '../types'

export default defineGame({
  id: 'ringelreihe',
  title: 'Ringel, Ringel, Reihe',
  emoji: '💃',
  category: 'draussen',
  minAge: 2,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  place: 'beides',
  order: 670,
  steps: [
    'Fasst euch an den Händen und bildet einen Kreis.',
    'Geht im Kreis und singt: „Ringel, Ringel, Reihe, wir sind der Kinder dreie …“',
    'Bei „Husch, husch, husch!“ setzen sich alle auf den Boden.',
    'Erfindet neue Schlüsse: hüpfen, drehen, auf die Zehenspitzen.',
  ],
  learn: 'Gemeinschaft, Rhythmus und Freude an Bewegung.',
})
