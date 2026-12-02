import { defineGame } from '../types'

export default defineGame({
  id: 'gummibaerchen',
  title: 'Wachsende Gummibärchen',
  emoji: '🐻',
  category: 'forschen',
  minAge: 4,
  minutes: 10,
  items: ['Gläser', 'Wasser', 'Salz'],
  tags: ['allein'],
  order: 630,
  steps: [
    'Legt Gummibärchen in Gläser mit Wasser, Salzwasser und Zuckerwasser. Eines bleibt trocken zum Vergleich.',
    'Wartet bis zum nächsten Tag.',
    'Vergleicht die Grösse: Welches ist am grössten geworden?',
    'Fühlt vorsichtig, wie sie sich verändert haben.',
  ],
  learn: 'Wasser wandert in Dinge hinein – das nennt man Osmose.',
})
