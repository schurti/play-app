import { defineGame } from '../types'

export default defineGame({
  id: 'fallschirm',
  title: 'Fallschirm-Test',
  emoji: '🪂',
  category: 'forschen',
  minAge: 4,
  minutes: 20,
  items: ['Küchenpapier', 'Schnur', 'Klebeband', 'Kuscheltier'],
  tags: ['allein', 'gruppe'],
  order: 430,
  steps: [
    'Bindet an die vier Ecken eines Taschentuchs oder einer Plastiktüte je eine Schnur.',
    'Hängt unten eine kleine Spielfigur oder Klammer an.',
    'Lasst den Fallschirm von einem Stuhl oder vom Balkon fallen.',
    'Vergleicht: Welcher Stoff, welche Grösse landet am sanftesten?',
  ],
  learn: 'Luftwiderstand erleben und Versuche vergleichen.',
})
