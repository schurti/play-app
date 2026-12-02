import { defineGame } from '../types'

export default defineGame({
  id: 'hauskonzert',
  title: 'Wohnzimmer-Konzert',
  emoji: '🎻',
  category: 'musik',
  minAge: 4,
  minutes: 30,
  items: ['Papier', 'Stifte', 'Töpfe'],
  tags: ['gruppe'],
  order: 390,
  steps: [
    'Das Kind übt ein Lied oder ein Musikstück mit einem echten oder selbst gebastelten Instrument.',
    'Es malt Eintrittskarten und ein Programm.',
    'Stellt Stühle auf und ladet Familie oder Nachbarn ein.',
    'Nach dem Konzert gibt es Applaus und eine Zugabe!',
  ],
  learn: 'Vor Publikum auftreten und Stolz erleben.',
})
