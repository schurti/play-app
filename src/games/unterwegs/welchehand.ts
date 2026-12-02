import { defineGame } from '../types'

export default defineGame({
  id: 'welchehand',
  title: 'Welche Hand?',
  emoji: '🫰',
  category: 'unterwegs',
  minAge: 2,
  minutes: 5,
  items: ['Münzen'],
  tags: ['gruppe', 'leise'],
  order: 250,
  steps: [
    'Versteckt eine Münze, einen Stein oder ein Gummibärchen in einer Hand.',
    'Haltet beide Fäuste nach vorne. Das Kind tippt auf eine.',
    'Richtig geraten? Dann darf es verstecken.',
    'Schwieriger: Die Hände hinter dem Rücken wechseln und Tricks machen.',
  ],
  learn: 'Aufmerksamkeit, Raten und Abwechseln.',
})
