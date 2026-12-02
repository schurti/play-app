import { defineGame } from '../types'

export default defineGame({
  id: 'feuerstelle',
  title: 'Stockbrot am Feuer',
  emoji: '🌭',
  category: 'draussen',
  minAge: 4,
  minutes: 60,
  items: ['Mehl', 'Salz', 'Wasser', 'Schüssel'],
  tags: ['gruppe'],
  seasons: ['sommer', 'herbst'],
  order: 460,
  steps: [
    'Knetet zu Hause einen einfachen Brotteig aus Mehl, Wasser, Salz und Hefe.',
    'Geht an eine offizielle Feuerstelle und sammelt dürre Äste.',
    'Jeder sucht einen langen Stock, wickelt eine Teigschlange darum und hält sie über die Glut.',
    'Drehen, drehen, drehen – bis das Brot goldbraun ist. Dazu passt ein Cervelat.',
  ],
  learn: 'Feuer respektvoll erleben und geduldig kochen.',
  adultNote:
    'Nur an erlaubten Feuerstellen, mit Abstand zur Glut und stets mit Erwachsenen. Feuer am Schluss gut löschen.',
})
