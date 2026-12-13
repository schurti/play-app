import { defineGame } from '../types'

export default defineGame({
  id: 'unterschiede',
  title: 'Unterschiede finden',
  emoji: '🔍',
  category: 'knobeln',
  minAge: 2,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 480,
  steps: [
    'Wählt oben das Alter. Die Aufgaben passen sich danach von selbst an.',
    'Vergleicht die beiden Bilder. Tippt im unteren Bild an, was anders ist.',
    'Etwas kann fehlen, dazugekommen, ausgetauscht oder kleiner sein.',
    'Die Kleinsten suchen einen grossen Unterschied, ab 6 Jahren sind es bis zu fünf feine.',
  ],
  learn: 'Genau hinschauen, vergleichen und sich konzentrieren.',
  adultNote:
    'Ein Spiel am Bildschirm: Danach verändert ihr euch gegenseitig und ratet, was anders ist.',
  tool: 'spot',
  realGame: 'wasistanders',
})
