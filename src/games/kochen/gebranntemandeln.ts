import { defineGame } from '../types'

export default defineGame({
  id: 'gebranntemandeln',
  title: 'Gebrannte Mandeln',
  emoji: '🥜',
  category: 'kochen',
  minAge: 5,
  minutes: 30,
  items: ['Töpfe', 'Backpapier', 'Gewürze'],
  tags: ['gruppe'],
  seasons: ['winter'],
  occasions: ['advent'],
  order: 320,
  steps: [
    'Gebt Zucker, Wasser und Zimt in eine beschichtete Pfanne und lasst es aufkochen.',
    'Gebt Mandeln dazu und rührt, bis der Zucker trocken und sandig wird.',
    'Weiterrühren, bis er wieder schmilzt und glänzt.',
    'Auf Backpapier ausbreiten und auseinanderzupfen, wenn sie abgekühlt sind. Es duftet wie am Weihnachtsmarkt!',
  ],
  learn: 'Wie Zucker sich durch Hitze verändert.',
  adultNote:
    'Heisser Zucker verbrennt stark: Das Kind darf nur zuschauen und am Schluss verpacken.',
})
