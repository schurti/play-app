import { defineGame } from '../types'

export default defineGame({
  id: 'buchpingpong',
  title: 'Bücher-Pingpong',
  emoji: '🏓',
  category: 'bewegung',
  minAge: 5,
  minutes: 15,
  items: ['Ping-Pong-Bälle', 'Bücher'],
  tags: ['gruppe'],
  order: 640,
  steps: [
    'Stellt in der Mitte eines Tisches eine Reihe aufrechter Bücher als Netz auf.',
    'Als Schläger dienen dicke Bücher, Bretter oder Teller.',
    'Spielt den Ping-Pong-Ball hin und her. Einmal auf der eigenen Seite aufkommen ist erlaubt.',
    'Zählt die Ballwechsel. Wer schafft zehn ohne Fehler?',
  ],
  learn: 'Auge-Hand-Koordination und Reaktion.',
})
