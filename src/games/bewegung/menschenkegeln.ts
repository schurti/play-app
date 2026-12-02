import { defineGame } from '../types'

export default defineGame({
  id: 'menschenkegeln',
  title: 'Menschen-Kegeln',
  emoji: '🎳',
  category: 'bewegung',
  minAge: 4,
  minutes: 10,
  items: ['Ball'],
  tags: ['gruppe'],
  order: 810,
  steps: [
    'Die Kinder stellen sich als Kegel in einem Dreieck auf.',
    'Eine Person rollt einen grossen, weichen Ball auf sie zu.',
    'Wer getroffen wird, fällt theatralisch und langsam um.',
    'Kegel, die nicht getroffen wurden, dürfen beim nächsten Wurf wackeln, aber nicht ausweichen!',
  ],
  learn: 'Zielen, Körperspannung und Lachen.',
})
