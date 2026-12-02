import { defineGame } from '../types'

export default defineGame({
  id: 'wuerfeltrick',
  title: 'Würfel-Zaubertrick',
  emoji: '🎲',
  category: 'knobeln',
  minAge: 6,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 280,
  steps: [
    'Verrät dem Kind ein Geheimnis: Die gegenüberliegenden Seiten eines Würfels ergeben zusammen immer 7.',
    'Stapelt drei Würfel zu einem Turm. Wie viele Punkte sind auf allen versteckten Flächen zusammen?',
    'Der Trick: 21 minus die Zahl ganz oben!',
    'Das Kind übt den Trick und zaubert dann für die Familie.',
  ],
  learn: 'Zahlenzusammenhänge entdecken und rechnen.',
})
