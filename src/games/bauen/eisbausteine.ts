import { defineGame } from '../types'

export default defineGame({
  id: 'eisbausteine',
  title: 'Eis-Bausteine',
  emoji: '🧊',
  category: 'bauen',
  minAge: 4,
  minutes: 30,
  items: ['Becher', 'Wasser', 'Farbe', 'Salz'],
  tags: ['gruppe'],
  place: 'draussen',
  seasons: ['winter'],
  order: 350,
  steps: [
    'Füllt am Vortag Becher, Joghurtbecher und Formen mit Wasser und etwas Farbe und stellt sie hinaus oder ins Tiefkühlfach.',
    'Drückt die Eisblöcke heraus.',
    'Baut daraus draussen eine bunte Eisburg.',
    'Mit einer Prise Salz zwischen den Blöcken kleben sie besser zusammen.',
  ],
  learn: 'Bauen mit ungewohntem Material und Gefrieren erleben.',
})
