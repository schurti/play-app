import { defineGame } from '../types'

export default defineGame({
  id: 'velomotor',
  title: 'Velo-Motor',
  emoji: '🚲',
  category: 'basteln',
  minAge: 4,
  minutes: 10,
  items: ['Karton', 'Klammern'],
  tags: ['allein'],
  place: 'draussen',
  order: 800,
  steps: [
    'Schneidet einen Streifen festen Karton.',
    'Klemmt ihn mit einer Wäscheklammer so an die Velogabel, dass er in die Speichen ragt.',
    'Fahrt los: Ratatatata – es klingt wie ein Motorrad!',
    'Je schneller ihr fahrt, desto lauter wird der Motor.',
  ],
  learn: 'Basteln, Klang und Freude am Velofahren.',
})
