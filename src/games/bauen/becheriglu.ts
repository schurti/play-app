import { defineGame } from '../types'

export default defineGame({
  id: 'becheriglu',
  title: 'Becher-Iglu',
  emoji: '☃️',
  category: 'bauen',
  minAge: 4,
  minutes: 25,
  items: ['Becher'],
  tags: ['gruppe'],
  seasons: ['winter'],
  order: 300,
  steps: [
    'Sammelt viele weisse Plastikbecher.',
    'Legt einen Kreis aus Bechern auf den Boden, die Öffnungen zeigen nach aussen.',
    'Baut Reihe um Reihe höher und macht den Kreis dabei immer etwas kleiner.',
    'Wird das Iglu gross genug für ein Kuscheltier oder sogar für ein Kind?',
  ],
  learn: 'Runde Formen planen und vorsichtig bauen.',
})
