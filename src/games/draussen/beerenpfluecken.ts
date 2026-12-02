import { defineGame } from '../types'

export default defineGame({
  id: 'beerenpfluecken',
  title: 'Beeren pflücken',
  emoji: '🍓',
  category: 'draussen',
  minAge: 3,
  minutes: 45,
  items: ['Eimer', 'Schüssel'],
  tags: ['gruppe'],
  seasons: ['sommer'],
  order: 480,
  steps: [
    'Sucht einen Selbstpflück-Hof oder Beeren im eigenen Garten.',
    'Das Kind lernt, welche Beeren reif sind: ganz rot, weich, lässt sich leicht abzupfen.',
    'Zählt beim Pflücken: Eine in den Eimer, eine in den Mund?',
    'Macht zu Hause Konfitüre, Glace oder einen Kuchen.',
  ],
  learn: 'Herkunft von Lebensmitteln und genaue Fingerbewegungen.',
  adultNote: 'Im Wald nur Beeren essen, die ihr sicher kennt.',
})
