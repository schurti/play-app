import { defineGame } from '../types'

export default defineGame({
  id: 'allesanders',
  title: 'Alle sind anders',
  emoji: '🌈',
  category: 'gefuehle',
  minAge: 4,
  minutes: 15,
  items: ['Spiegel', 'Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 340,
  steps: [
    'Schaut euch gemeinsam im Spiegel an: Haarfarbe, Augenfarbe, Grösse, Sommersprossen.',
    'Zählt auf, was gleich ist und was anders.',
    'Fragt auch: Was isst du gerne? Was macht dir Angst? Welche Sprache sprichst du?',
    'Malt ein Bild der ganzen Familie oder Klasse mit allen Unterschieden.',
  ],
  learn: 'Vielfalt entdecken und schätzen.',
})
