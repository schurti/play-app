import { defineGame } from '../types'

export default defineGame({
  id: 'papierperlen',
  title: 'Papier-Perlen',
  emoji: '📿',
  category: 'basteln',
  minAge: 5,
  minutes: 30,
  items: ['Zeitung', 'Leim', 'Schnur'],
  tags: ['allein', 'leise'],
  order: 560,
  steps: [
    'Schneidet aus bunten Zeitschriften lange, spitze Dreiecke.',
    'Wickelt jedes Dreieck von der breiten Seite her eng um einen Zahnstocher oder einen Strohhalm.',
    'Klebt die Spitze mit Leim fest und zieht die Perle ab.',
    'Fädelt die Perlen zu einer Kette oder einem Armband auf.',
  ],
  learn: 'Feinmotorik und aus Altpapier Schmuck machen.',
})
