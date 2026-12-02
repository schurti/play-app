import { defineGame } from '../types'

export default defineGame({
  id: 'schnippschnapp',
  title: 'Papier-Wahrsager',
  emoji: '👆',
  category: 'basteln',
  minAge: 5,
  minutes: 20,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 490,
  steps: [
    'Faltet aus einem quadratischen Blatt den klassischen Papier-Wahrsager („Himmel und Hölle“ für die Finger).',
    'Schreibt Farben auf die äusseren Felder und Zahlen innen.',
    'Unter die innersten Klappen kommen lustige Aufträge: „Mach einen Handstand!“ „Du bekommst heute ein Glace.“',
    'Fragt: Welche Farbe? Welche Zahl? Dann schnippt ihr auf und zu und lest vor.',
  ],
  learn: 'Falten, Zählen und lustige Sprüche erfinden.',
})
