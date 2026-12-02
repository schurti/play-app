import { defineGame } from '../types'

export default defineGame({
  id: 'nassekreide',
  title: 'Nasse Kreide',
  emoji: '🖍️',
  category: 'malen',
  minAge: 3,
  minutes: 15,
  items: ['Kreide', 'Wasser', 'Papier', 'Becher'],
  tags: ['allein'],
  order: 390,
  steps: [
    'Stellt einen Becher mit Wasser bereit.',
    'Taucht Kreide kurz ins Wasser und malt auf dunkles Papier.',
    'Die Farben leuchten viel stärker als trocken!',
    'Vergleicht: Wie sieht der gleiche Strich trocken aus?',
  ],
  learn: 'Farbwirkung und Materialien entdecken.',
  variants:
    'Draussen: nasse Kreide auf trockenem Boden oder trockene Kreide auf nassem Boden.',
})
