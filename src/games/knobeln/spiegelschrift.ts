import { defineGame } from '../types'

export default defineGame({
  id: 'spiegelschrift',
  title: 'Spiegelschrift',
  emoji: '🪞',
  category: 'knobeln',
  minAge: 6,
  minutes: 10,
  items: ['Papier', 'Stifte', 'Spiegel'],
  tags: ['allein', 'leise'],
  order: 360,
  steps: [
    'Schreibt ein Wort in Spiegelschrift auf ein Blatt.',
    'Das Kind versucht es zuerst ohne Hilfe zu lesen.',
    'Dann hält es einen Spiegel daneben. Ah!',
    'Kann das Kind selbst in Spiegelschrift schreiben? Mit dem Spiegel kontrollieren.',
  ],
  learn: 'Buchstaben und Raumlage genau betrachten.',
})
