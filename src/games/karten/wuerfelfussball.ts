import { defineGame } from '../types'

export default defineGame({
  id: 'wuerfelfussball',
  title: 'Würfel-Fussball',
  emoji: '⚽',
  category: 'karten',
  minAge: 5,
  minutes: 15,
  items: ['Papier', 'Stifte', 'Münzen'],
  tags: ['gruppe'],
  order: 320,
  steps: [
    'Zeichnet ein Fussballfeld mit sieben Linien von Tor zu Tor. Eine Münze ist der Ball in der Mitte.',
    'Abwechselnd würfelt jeder: 1 bis 3 – der Ball rollt so viele Linien zum gegnerischen Tor. 4 und 5 – Pass, nochmals würfeln. 6 – Torschuss!',
    'Beim Torschuss würfelt der Gegner als Torhüter: Bei 5 oder 6 hält er.',
    'Wer hat nach zehn Minuten mehr Tore?',
  ],
  learn: 'Würfelzahlen lesen und Regeln anwenden.',
  tool: 'dice',
})
