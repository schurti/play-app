import { defineGame } from '../types'

export default defineGame({
  id: 'chaesladen',
  title: 'Chäsladen',
  emoji: '🧀',
  category: 'lernen',
  minAge: 4,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 1100,
  steps: [
    'Wählt oben das Alter. Die Aufgaben passen sich danach von selbst an.',
    'Mit 4 Jahren sucht ihr im Münzhaufen alle Münzen, die gleich aussehen wie die grosse oben.',
    'Mit 5 Jahren legt ihr mit Ein-, Zwei- und Fünffränklern genau den Preis auf den Ladentisch.',
    'Ab 6 Jahren rechnet ihr das Rückgeld aus, zuletzt mit Rappen.',
  ],
  learn:
    'Schweizer Münzen erkennen, Beträge zusammenzählen und Rückgeld rechnen.',
  adultNote:
    'Ein Spiel am Bildschirm: Danach spielt ihr Laden mit echtem Münz.',
  tool: 'shop',
  realGame: 'kaufladen',
})
