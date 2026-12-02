import { defineGame } from '../types'

export default defineGame({
  id: 'tierfell',
  title: 'Tierfell-Muster',
  emoji: '🦓',
  category: 'malen',
  minAge: 4,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 540,
  steps: [
    'Schaut Fotos von Tierfellen an: Zebra, Giraffe, Leopard, Tiger, Kuh.',
    'Malt grosse Umrisse von Tieren und füllt sie mit dem passenden Muster.',
    'Dann das Lustige: Ein Elefant mit Zebrastreifen, eine Kuh mit Leopardenflecken!',
    'Erfindet ein ganz neues Fellmuster.',
  ],
  learn: 'Muster beobachten und nachzeichnen.',
})
