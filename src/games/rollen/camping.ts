import { defineGame } from '../types'

export default defineGame({
  id: 'camping',
  title: 'Camping im Wohnzimmer',
  emoji: '⛺',
  category: 'rollen',
  minAge: 3,
  minutes: 45,
  items: ['Decke', 'Kissen', 'Taschenlampe'],
  tags: ['gruppe'],
  order: 340,
  steps: [
    'Baut aus Decken, Stühlen und Wäscheklammern ein Zelt.',
    'Legt Schlafsäcke und Kissen hinein.',
    'Macht ein „Lagerfeuer“ aus roten Tüchern und einer Taschenlampe.',
    'Grilliert Marshmallows aus Watte, erzählt Geschichten und schlaft vielleicht sogar dort.',
  ],
  learn: 'Fantasie, Bauen und Gemütlichkeit.',
})
