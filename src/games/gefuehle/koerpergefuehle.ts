import { defineGame } from '../types'

export default defineGame({
  id: 'koerpergefuehle',
  title: 'Wo wohnt das Gefühl?',
  emoji: '❤️',
  category: 'gefuehle',
  minAge: 4,
  minutes: 20,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 290,
  steps: [
    'Zeichnet einen grossen Körperumriss auf Papier.',
    'Fragt: Wo spürst du Wut? Im Bauch, in den Fäusten, im Kopf? Und Freude? Angst? Aufregung?',
    'Das Kind malt jedes Gefühl mit einer eigenen Farbe an die Stelle im Körper.',
    'Vergleicht: Spüren andere das gleiche Gefühl an einem anderen Ort?',
  ],
  learn: 'Gefühle im Körper wahrnehmen und benennen.',
})
