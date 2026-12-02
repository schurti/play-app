import { defineGame } from '../types'

export default defineGame({
  id: 'teppichklopfen',
  title: 'Teppich klopfen',
  emoji: '🧹',
  category: 'haushalt',
  minAge: 4,
  minutes: 15,
  items: ['Decke', 'Besen'],
  tags: ['gruppe'],
  place: 'draussen',
  order: 380,
  steps: [
    'Hängt einen kleinen Teppich, eine Decke oder Sofakissen über ein Geländer oder eine Wäschestange.',
    'Das Kind klopft mit einem Teppichklopfer oder einem Tennisschläger kräftig darauf.',
    'Seht ihr die Staubwolken in der Sonne?',
    'Zählt die Schläge, klopft im Rhythmus eines Liedes und wechselt euch ab.',
  ],
  learn: 'Kraft einsetzen, mithelfen und Dampf ablassen.',
})
