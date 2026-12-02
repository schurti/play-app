import { defineGame } from '../types'

export default defineGame({
  id: 'mundart',
  title: 'Mundart-Dolmetscher',
  emoji: '🏔️',
  category: 'sprache',
  minAge: 5,
  minutes: 10,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 300,
  steps: [
    'Ihr sagt ein Wort auf Schweizerdeutsch: Rüebli, Gümmeli, Velo, Chuchichäschtli.',
    'Das Kind übersetzt es ins Hochdeutsche – oder umgekehrt.',
    'Sammelt lustige Wörter, die es nur im Dialekt gibt.',
    'Kennt jemand Wörter aus einem anderen Dialekt? Wie sagt man in Bern, Basel, Wallis?',
  ],
  learn: 'Dialekt und Hochdeutsch bewusst unterscheiden.',
})
