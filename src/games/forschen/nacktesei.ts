import { defineGame } from '../types'

export default defineGame({
  id: 'nacktesei',
  title: 'Das nackte Ei',
  emoji: '🥚',
  category: 'forschen',
  minAge: 5,
  minutes: 15,
  items: ['Ei', 'Gläser', 'Essig & Natron'],
  tags: ['allein'],
  order: 470,
  steps: [
    'Legt ein rohes Ei in ein Glas und giesst Essig darüber, bis es bedeckt ist.',
    'Beobachtet die Bläschen an der Schale.',
    'Nach zwei Tagen ist die Schale verschwunden! Das Ei ist weich und wabbelig.',
    'Leuchtet mit der Taschenlampe hindurch. Lasst es vorsichtig aus kleiner Höhe hüpfen.',
  ],
  learn: 'Kalk und Säure – und wie eine Eihaut aussieht.',
})
