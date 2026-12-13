import { defineGame } from '../types'

export default defineGame({
  id: 'roboterweg',
  title: 'Roboter-Weg',
  emoji: '🤖',
  category: 'knobeln',
  minAge: 4,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 460,
  steps: [
    'Wählt oben das Alter. Der Roboter soll zum Stern, ohne an Steine oder den Rand zu stossen.',
    'Mit 4 Jahren fährt er bei jedem Pfeil sofort los.',
    'Ab 5 Jahren plant ihr zuerst alle Pfeile und drückt dann auf Start.',
    'Ab 6 Jahren spart ×2 und ×3 Befehle, manchmal sind nur wenige erlaubt.',
  ],
  learn: 'Vorausdenken, Richtungen und erste Schritte im Programmieren.',
  adultNote:
    'Ein Spiel am Bildschirm: Danach spielt ihr Roboter-Sprache in echt, ein Kind ist der Roboter.',
  tool: 'robot',
  realGame: 'robotersprache',
})
