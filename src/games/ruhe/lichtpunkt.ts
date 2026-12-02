import { defineGame } from '../types'

export default defineGame({
  id: 'lichtpunkt',
  title: 'Lichtpunkt verfolgen',
  emoji: '🔦',
  category: 'ruhe',
  minAge: 3,
  minutes: 10,
  items: ['Taschenlampe'],
  tags: ['allein', 'leise'],
  order: 520,
  steps: [
    'Das Kind liegt im dunklen Zimmer auf dem Rücken.',
    'Ihr lasst einen Taschenlampen-Punkt ganz langsam über die Decke wandern.',
    'Das Kind folgt dem Punkt nur mit den Augen – der Kopf bleibt still.',
    'Der Punkt wird immer langsamer und bleibt schliesslich stehen. Licht aus.',
  ],
  learn: 'Zur Ruhe kommen und die Augen entspannen.',
})
