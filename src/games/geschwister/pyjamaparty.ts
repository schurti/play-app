import { defineGame } from '../types'

export default defineGame({
  id: 'pyjamaparty',
  title: 'Geschwister-Pyjama-Party',
  emoji: '🛏️',
  category: 'geschwister',
  minAge: 4,
  minutes: 60,
  items: ['Decke', 'Kissen', 'Taschenlampe', 'Bücher'],
  tags: ['gruppe'],
  order: 320,
  steps: [
    'Die Geschwister dürfen eine Nacht im selben Zimmer schlafen – auf Matratzen am Boden.',
    'Sie bauen ein Nest aus Decken und Kissen.',
    'Mit der Taschenlampe lesen sie zusammen ein Buch oder erzählen Geschichten.',
    'Ein Erwachsener bringt einen Gute-Nacht-Snack und vereinbart, wann das Licht ausgeht.',
  ],
  learn: 'Nähe und schöne gemeinsame Erinnerungen.',
})
