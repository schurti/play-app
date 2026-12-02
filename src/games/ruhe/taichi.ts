import { defineGame } from '../types'

export default defineGame({
  id: 'taichi',
  title: 'Zeitlupen-Kämpfer',
  emoji: '🧘',
  category: 'ruhe',
  minAge: 4,
  minutes: 10,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 420,
  steps: [
    'Stellt euch hin, Knie leicht gebeugt.',
    'Bewegt euch so langsam wie möglich: Arme heben wie eine aufgehende Sonne, schieben wie gegen eine Wand, eine Kugel aus Luft formen.',
    'Atmet dabei ruhig ein, wenn die Arme hochgehen, und aus, wenn sie sinken.',
    'Das Kind darf eine eigene Zeitlupen-Bewegung vormachen.',
  ],
  learn: 'Ruhige Bewegungen, Gleichgewicht und Atmung.',
})
