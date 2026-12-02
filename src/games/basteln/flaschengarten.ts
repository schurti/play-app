import { defineGame } from '../types'

export default defineGame({
  id: 'flaschengarten',
  title: 'Flaschen-Garten',
  emoji: '🪴',
  category: 'basteln',
  minAge: 5,
  minutes: 30,
  items: ['Gläser', 'Löffel', 'Wasser'],
  tags: ['allein', 'leise'],
  order: 600,
  steps: [
    'Nehmt ein grosses Glas mit Deckel.',
    'Füllt unten eine Schicht Kies, darüber Erde.',
    'Pflanzt mit einem Löffel kleine Moospolster und Pflänzchen hinein, dazu Steine und einen Zapfen.',
    'Einmal giessen, Deckel drauf. Der kleine Garten giesst sich selbst!',
  ],
  learn: 'Wasserkreislauf und Pflanzen beobachten.',
})
