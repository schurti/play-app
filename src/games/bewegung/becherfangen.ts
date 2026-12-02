import { defineGame } from '../types'

export default defineGame({
  id: 'becherfangen',
  title: 'Becher-Fangen',
  emoji: '🥤',
  category: 'bewegung',
  minAge: 4,
  minutes: 10,
  items: ['Becher', 'Ping-Pong-Bälle', 'Ball'],
  tags: ['gruppe'],
  order: 800,
  steps: [
    'Jeder hält einen grossen Becher oder einen kleinen Eimer in der Hand.',
    'Werft euch einen Ping-Pong-Ball oder einen kleinen weichen Ball zu.',
    'Gefangen wird nur mit dem Becher – nicht mit den Händen!',
    'Nach jedem Fang einen Schritt zurück. Wie weit schafft ihr es?',
  ],
  learn: 'Auge-Hand-Koordination und Ballgefühl.',
})
