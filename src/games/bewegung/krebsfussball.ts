import { defineGame } from '../types'

export default defineGame({
  id: 'krebsfussball',
  title: 'Krebs-Fussball',
  emoji: '🦀',
  category: 'bewegung',
  minAge: 4,
  minutes: 15,
  items: ['Ball'],
  tags: ['gruppe'],
  order: 540,
  steps: [
    'Alle gehen in die Krebs-Stellung: Hände und Füsse am Boden, Bauch nach oben.',
    'Spielt Fussball mit einem weichen Ball – nur mit den Füssen und im Krebsgang!',
    'Zwei Kissen sind die Tore.',
    'Wer müde wird, darf kurz den Po absetzen.',
  ],
  learn: 'Kraft in Armen und Rumpf und viel Gelächter.',
})
