import { defineGame } from '../types'

export default defineGame({
  id: 'rutsche',
  title: 'Kuscheltier-Rutschbahn',
  emoji: '🛝',
  category: 'bauen',
  minAge: 3,
  minutes: 20,
  items: ['Karton', 'Bücher', 'Kuscheltier', 'Klebeband'],
  tags: ['allein'],
  order: 310,
  steps: [
    'Lehnt ein langes Kartonstück an einen Stapel Bücher oder ans Sofa.',
    'Klebt seitlich Ränder an, damit nichts herunterfällt.',
    'Lasst Kuscheltiere, Bälle und Autos hinunterrutschen.',
    'Was rutscht am schnellsten? Was passiert, wenn die Rutsche steiler wird?',
  ],
  learn: 'Gefälle und Geschwindigkeit erleben.',
})
