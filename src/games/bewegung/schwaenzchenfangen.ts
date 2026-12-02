import { defineGame } from '../types'

export default defineGame({
  id: 'schwaenzchenfangen',
  title: 'Schwänzchen-Fangis',
  emoji: '🦊',
  category: 'bewegung',
  minAge: 4,
  minutes: 15,
  items: ['Tuch'],
  tags: ['gruppe'],
  place: 'beides',
  order: 720,
  steps: [
    'Jedes Kind steckt sich ein Tuch oder eine Socke hinten in den Hosenbund: Das ist sein Fuchsschwanz.',
    'Alle versuchen, die Schwänze der anderen zu erwischen und ihren eigenen zu schützen.',
    'Wer einen Schwanz ergattert, steckt ihn zu seinem eigenen dazu.',
    'Wer hat am Schluss die meisten Schwänze?',
  ],
  learn: 'Ausweichen, Schnelligkeit und Reaktion.',
})
