import { defineGame } from '../types'

export default defineGame({
  id: 'zitronenbatterie',
  title: 'Zitronen-Batterie',
  emoji: '🍋',
  category: 'forschen',
  minAge: 6,
  minutes: 25,
  items: ['Zitrone', 'Münzen'],
  tags: ['gruppe'],
  order: 520,
  steps: [
    'Steckt in eine Zitrone einen verzinkten Nagel und eine Kupfermünze, nah beieinander.',
    'Macht das mit drei oder vier Zitronen.',
    'Verbindet jeweils den Nagel der einen mit der Münze der nächsten mit Kabeln und Krokodilklemmen.',
    'Schliesst eine LED an die beiden freien Enden an. Leuchtet sie?',
  ],
  learn: 'Strom entsteht aus chemischen Reaktionen.',
})
