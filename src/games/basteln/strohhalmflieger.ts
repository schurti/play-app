import { defineGame } from '../types'

export default defineGame({
  id: 'strohhalmflieger',
  title: 'Strohhalm-Flieger',
  emoji: '✈️',
  category: 'basteln',
  minAge: 5,
  minutes: 15,
  items: ['Strohhalme', 'Papier', 'Klebeband'],
  tags: ['gruppe'],
  order: 780,
  steps: [
    'Schneidet zwei Papierstreifen, einen kurzen und einen langen.',
    'Formt aus jedem Streifen einen Ring und klebt ihn zu.',
    'Klebt die Ringe an die beiden Enden eines Strohhalms – vorne der kleine, hinten der grosse.',
    'Werft den Flieger wie einen Pfeil. Er fliegt weiter als viele Papierflieger!',
  ],
  learn: 'Ausprobieren und Flugeigenschaften vergleichen.',
})
