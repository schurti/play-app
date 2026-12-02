import { defineGame } from '../types'

export default defineGame({
  id: 'kerzeimglas',
  title: 'Kerze unter dem Glas',
  emoji: '🕯️',
  category: 'forschen',
  minAge: 5,
  minutes: 10,
  items: ['Gläser', 'Teller'],
  tags: ['gruppe'],
  order: 480,
  steps: [
    'Stellt ein Teelicht auf einen Teller und zündet es an.',
    'Stülpt ein Glas darüber.',
    'Was passiert mit der Flamme? Zählt die Sekunden.',
    'Probiert es mit einem grösseren und einem kleineren Glas. Feuer braucht Luft!',
  ],
  learn: 'Feuer braucht Sauerstoff zum Brennen.',
  adultNote: 'Experimente mit Feuer nur mit Erwachsenen.',
})
