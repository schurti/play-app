import { defineGame } from '../types'

export default defineGame({
  id: 'hoerbuch',
  title: 'Hörbuch-Zeit',
  emoji: '🎧',
  category: 'ruhe',
  minAge: 3,
  minutes: 30,
  items: ['Kissen', 'Decke', 'Handy'],
  tags: ['allein', 'leise'],
  order: 530,
  steps: [
    'Richtet einen gemütlichen Platz mit Kissen und Decke ein.',
    'Wählt zusammen ein Hörbuch oder eine Hörgeschichte.',
    'Das Kind darf dabei malen, kneten oder einfach liegen.',
    'Danach erzählt es, was ihm am besten gefallen hat.',
  ],
  learn: 'Zuhören, Fantasie und Erholung.',
})
