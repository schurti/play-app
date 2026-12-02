import { defineGame } from '../types'

export default defineGame({
  id: 'rodeo',
  title: 'Pferde-Rodeo',
  emoji: '🐴',
  category: 'bewegung',
  minAge: 3,
  minutes: 5,
  items: ['Kissen'],
  tags: ['gruppe'],
  order: 760,
  steps: [
    'Ein Erwachsener geht auf alle Viere: Das ist das wilde Pferd.',
    'Das Kind setzt sich auf den Rücken und hält sich fest.',
    'Das Pferd schaukelt, wackelt und bockt sanft. Wie lange bleibt der Reiter oben?',
    'Legt Kissen rundherum, damit das Herunterfallen weich ist.',
  ],
  learn: 'Gleichgewicht, Körperspannung und Lachen.',
})
