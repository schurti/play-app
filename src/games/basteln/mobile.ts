import { defineGame } from '../types'

export default defineGame({
  id: 'mobile',
  title: 'Mobile',
  emoji: '🐬',
  category: 'basteln',
  minAge: 5,
  minutes: 30,
  items: ['Kleiderbügel', 'Schnur', 'Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 590,
  steps: [
    'Wählt ein Thema: Meer, Weltall, Wald.',
    'Malt und schneidet passende Figuren aus Papier aus: Fische, Planeten, Blätter.',
    'Hängt sie an verschieden lange Schnüre und bindet sie an einen Kleiderbügel.',
    'Schiebt die Schnüre, bis alles im Gleichgewicht hängt.',
  ],
  learn: 'Gleichgewicht verstehen und gestalten.',
})
