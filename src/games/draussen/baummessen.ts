import { defineGame } from '../types'

export default defineGame({
  id: 'baummessen',
  title: 'Wie hoch ist der Baum?',
  emoji: '📏',
  category: 'draussen',
  minAge: 6,
  minutes: 20,
  items: [],
  tags: ['gruppe'],
  order: 710,
  steps: [
    'Das Kind nimmt einen Stock, der so lang ist wie sein Arm, und hält ihn senkrecht vor sich.',
    'Es geht so weit vom Baum weg, bis die Stockspitze genau die Baumspitze verdeckt.',
    'Jetzt ist der Abstand bis zum Baum ungefähr so gross wie der Baum hoch!',
    'Zählt die Schritte bis zum Stamm.',
  ],
  learn: 'Messen mit einem einfachen Trick.',
})
