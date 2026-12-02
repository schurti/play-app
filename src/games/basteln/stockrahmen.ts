import { defineGame } from '../types'

export default defineGame({
  id: 'stockrahmen',
  title: 'Bilderrahmen aus Stöcken',
  emoji: '🖼️',
  category: 'basteln',
  minAge: 4,
  minutes: 20,
  items: ['Schnur', 'Wolle', 'Papier'],
  tags: ['allein'],
  place: 'beides',
  order: 610,
  steps: [
    'Sammelt vier etwa gleich lange Stöcke.',
    'Legt sie zu einem Viereck und bindet die Ecken mit Schnur fest.',
    'Umwickelt den Rahmen mit bunter Wolle.',
    'Klebt ein Foto oder eine Zeichnung hinein und hängt es auf.',
  ],
  learn: 'Naturmaterial verbinden und Knoten üben.',
})
