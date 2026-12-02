import { defineGame } from '../types'

export default defineGame({
  id: 'katapult',
  title: 'Löffel-Katapult',
  emoji: '🥄',
  category: 'basteln',
  minAge: 5,
  minutes: 20,
  items: ['Löffel', 'Gummibänder', 'Bausteine', 'Watte'],
  tags: ['allein', 'gruppe'],
  order: 630,
  steps: [
    'Stapelt ein paar Bausteine oder Holzstäbchen und bindet sie mit Gummibändern zusammen.',
    'Legt einen Löffel quer darüber und befestigt ihn hinten mit einem Gummiband am Stapel.',
    'Legt einen Wattebausch in den Löffel, drückt ihn nach unten und lasst los.',
    'Wie weit fliegt die Watte? Baut eine Becherburg zum Abschiessen.',
  ],
  learn: 'Hebelwirkung und Kraft verstehen.',
})
