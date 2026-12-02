import { defineGame } from '../types'

export default defineGame({
  id: 'stammbaum',
  title: 'Wer ist wessen …?',
  emoji: '🌳',
  category: 'knobeln',
  minAge: 5,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe', 'leise'],
  order: 380,
  steps: [
    'Malt zusammen einen einfachen Familienbaum mit Grosseltern, Eltern, Tanten, Onkel, Cousins.',
    'Stellt Rätselfragen: „Wer ist die Mama von deinem Papi?“ „Was ist der Bruder von Mami für dich?“',
    'Das Kind fährt mit dem Finger die Linien entlang und findet die Antwort.',
    'Wer ist dein Cousin? Wer hat die meisten Enkel?',
  ],
  learn: 'Familienbeziehungen verstehen und logisch verbinden.',
})
