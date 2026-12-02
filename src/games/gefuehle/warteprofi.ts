import { defineGame } from '../types'

export default defineGame({
  id: 'warteprofi',
  title: 'Warte-Profi',
  emoji: '⏰',
  category: 'gefuehle',
  minAge: 4,
  minutes: 10,
  items: ['Teller'],
  tags: ['allein'],
  order: 310,
  steps: [
    'Legt ein Gummibärchen auf einen Teller vor das Kind.',
    'Wenn es fünf Minuten warten kann, ohne es zu essen, bekommt es zwei.',
    'Sammelt Ideen, wie das Warten leichter geht: singen, wegschauen, die Augen schliessen, etwas anderes spielen.',
    'Danach redet ihr: Was hat geholfen? Wann musst du im Alltag warten?',
  ],
  learn: 'Geduld und Strategien zur Selbstkontrolle.',
})
