import { defineGame } from '../types'

export default defineGame({
  id: 'duftsaeckchen',
  title: 'Duft-Säckchen',
  emoji: '🌸',
  category: 'ruhe',
  minAge: 4,
  minutes: 20,
  items: ['Socken', 'Gewürze', 'Schnur'],
  tags: ['allein', 'leise'],
  order: 560,
  steps: [
    'Füllt eine saubere, einzelne Socke oder ein Stoffsäckchen mit getrocknetem Lavendel, Kamille oder Zimtstangen.',
    'Bindet es mit Schnur gut zu.',
    'Das Kind riecht daran, wenn es sich beruhigen will oder zum Einschlafen.',
    'Legt es unters Kissen.',
  ],
  learn: 'Den Geruchssinn als Ruhe-Hilfe nutzen.',
})
