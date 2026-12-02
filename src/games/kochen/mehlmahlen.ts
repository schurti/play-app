import { defineGame } from '../types'

export default defineGame({
  id: 'mehlmahlen',
  title: 'Vom Korn zum Mehl',
  emoji: '🥖',
  category: 'kochen',
  minAge: 4,
  minutes: 20,
  items: ['Mehl', 'Schüssel'],
  tags: ['allein'],
  order: 480,
  steps: [
    'Besorgt Weizen- oder Dinkelkörner im Laden oder auf dem Bauernhof.',
    'Das Kind mahlt sie mit einem Mörser, einer Kaffeemühle oder zwischen zwei Steinen.',
    'Vergleicht mit gekauftem Mehl: Wie fein ist es? Wie lange dauert es?',
    'Backt aus dem eigenen Mehl ein kleines Fladenbrot.',
  ],
  learn: 'Herkunft unseres Brotes verstehen.',
  adultNote: 'Eine elektrische Kaffeemühle bedient nur ein Erwachsener.',
})
