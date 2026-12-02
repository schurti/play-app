import { defineGame } from '../types'

export default defineGame({
  id: 'kaestchenfussball',
  title: 'Kästchen-Fussball',
  emoji: '⚽',
  category: 'papier',
  minAge: 6,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe', 'leise'],
  order: 330,
  steps: [
    'Zeichnet auf Karopapier ein Spielfeld von 8 mal 10 Kästchen mit einem Tor auf jeder Seite. Der Ball liegt als Punkt in der Mitte.',
    'Abwechselnd zieht jeder eine Linie von einem Kreuzungspunkt zum nächsten – gerade oder schräg.',
    'Trifft der Ball auf einen Punkt, an dem schon eine Linie ist, darf man nochmals ziehen.',
    'Wer den Ball ins gegnerische Tor bringt, gewinnt.',
  ],
  learn: 'Vorausdenken und Raumlage auf dem Papier.',
})
