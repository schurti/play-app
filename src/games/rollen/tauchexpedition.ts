import { defineGame } from '../types'

export default defineGame({
  id: 'tauchexpedition',
  title: 'Tauch-Expedition',
  emoji: '🐡',
  category: 'rollen',
  minAge: 3,
  minutes: 25,
  items: ['Decke', 'Kuscheltier', 'Taschenlampe'],
  tags: ['gruppe'],
  order: 350,
  steps: [
    'Legt blaue Decken und Tücher aus: Das ist das Meer.',
    'Versteckt Kuscheltiere und Spielzeug als Meerestiere unter dem Tisch und hinter dem Sofa.',
    'Zieht Taucherbrillen an und taucht mit der Taschenlampe ab.',
    'Welche Tiere entdeckt ihr? Erzählt nach dem Auftauchen von der Expedition.',
  ],
  learn: 'Fantasiewelten erschaffen und Meerestiere kennen.',
})
