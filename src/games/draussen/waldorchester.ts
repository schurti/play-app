import { defineGame } from '../types'

export default defineGame({
  id: 'waldorchester',
  title: 'Wald-Orchester',
  emoji: '🥁',
  category: 'draussen',
  minAge: 3,
  minutes: 20,
  items: [],
  tags: ['gruppe'],
  order: 730,
  steps: [
    'Sucht im Wald Dinge, die Klänge machen: Stöcke, Steine, Zapfen, trockenes Laub.',
    'Probiert aus: Klopft auf einen Baumstamm, reibt Steine aneinander, raschelt mit Blättern.',
    'Jeder wählt ein Instrument.',
    'Ein Dirigent gibt den Takt an. Spielt laut, leise, schnell und langsam.',
  ],
  learn: 'Klänge in der Natur entdecken und zusammen musizieren.',
})
