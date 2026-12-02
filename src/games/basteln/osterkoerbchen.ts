import { defineGame } from '../types'

export default defineGame({
  id: 'osterkoerbchen',
  title: 'Oster-Körbchen',
  emoji: '🐰',
  category: 'basteln',
  minAge: 4,
  minutes: 25,
  items: ['Eierkarton', 'Papier', 'Farbe', 'Leim'],
  tags: ['allein'],
  seasons: ['fruehling'],
  occasions: ['ostern'],
  order: 510,
  steps: [
    'Schneidet aus einem Eierkarton vier Mulden heraus.',
    'Bemalt sie bunt oder macht ein Hasengesicht daraus.',
    'Klebt einen Papierstreifen als Henkel darüber.',
    'Füllt sie mit Gras oder Papierschnipseln und versteckt kleine Eier darin.',
  ],
  learn: 'Schneiden, Malen und Vorbereitung auf Ostern.',
})
