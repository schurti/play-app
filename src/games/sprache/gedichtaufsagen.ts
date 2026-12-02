import { defineGame } from '../types'

export default defineGame({
  id: 'gedichtaufsagen',
  title: 'Gedicht aufsagen',
  emoji: '📜',
  category: 'sprache',
  minAge: 4,
  minutes: 15,
  items: [],
  tags: ['gruppe'],
  occasions: ['samichlaus'],
  order: 480,
  steps: [
    'Wählt ein kurzes Gedicht oder einen Vers – für Grosi zum Geburtstag oder für den Samichlaus.',
    'Lernt Zeile für Zeile, mit Bewegungen zu jeder Zeile.',
    'Übt laut, leise, langsam und mit Gefühl.',
    'Tragt das Gedicht vor Publikum vor. Applaus!',
  ],
  learn: 'Auswendig lernen und vor anderen sprechen.',
})
