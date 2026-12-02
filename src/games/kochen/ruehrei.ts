import { defineGame } from '../types'

export default defineGame({
  id: 'ruehrei',
  title: 'Rührei braten',
  emoji: '🍳',
  category: 'kochen',
  minAge: 4,
  minutes: 15,
  items: ['Ei', 'Schüssel', 'Salz', 'Pfeffer'],
  tags: ['allein'],
  order: 230,
  steps: [
    'Das Kind schlägt Eier an der Schüsselkante auf. Schalenstücke fischt es mit einer Eierschale wieder heraus.',
    'Mit einer Gabel verquirlen, salzen und pfeffern.',
    'Zusammen am Herd: Das Kind rührt mit einem Holzlöffel, bis das Ei fest wird.',
    'Mit Schnittlauch bestreuen und geniessen.',
  ],
  learn: 'Selbständigkeit in der Küche und Veränderung durch Hitze.',
  adultNote: 'Am Herd immer neben dem Kind stehen.',
})
