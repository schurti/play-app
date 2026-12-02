import { defineGame } from '../types'

export default defineGame({
  id: 'geschwisterbuch',
  title: 'Unser Geschwister-Buch',
  emoji: '📖',
  category: 'geschwister',
  minAge: 4,
  minutes: 30,
  items: ['Papier', 'Stifte', 'Leim'],
  tags: ['gruppe'],
  order: 200,
  steps: [
    'Heftet Blätter zu einem Buch.',
    'Jedes Kind gestaltet Seiten über das andere: Lieblingsessen, Lieblingsspiel, was ich an dir mag, unser lustigstes Erlebnis.',
    'Klebt Fotos ein und malt Bilder dazu.',
    'Lest das Buch zusammen und ergänzt es jedes Jahr.',
  ],
  learn: 'Wertschätzung zwischen Geschwistern stärken.',
})
