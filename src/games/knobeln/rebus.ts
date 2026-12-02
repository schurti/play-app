import { defineGame } from '../types'

export default defineGame({
  id: 'rebus',
  title: 'Bilder-Rätsel',
  emoji: '🖼️',
  category: 'knobeln',
  minAge: 6,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe', 'leise'],
  order: 430,
  steps: [
    'Malt Bilder, deren Namen zusammen ein neues Wort ergeben: Sonne + Blume = Sonnenblume, Haus + Schuh = Hausschuh.',
    'Das Kind errät das ganze Wort.',
    'Dann malt das Kind eigene Bilder-Rätsel.',
    'Für Profis: Buchstaben wegnehmen. Ein Bild vom Hasen ohne H wird zu „Asen“ …',
  ],
  learn: 'Wörter zerlegen und kombinieren.',
})
