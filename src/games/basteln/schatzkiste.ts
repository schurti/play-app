import { defineGame } from '../types'

export default defineGame({
  id: 'schatzkiste',
  title: 'Schatzkiste',
  emoji: '💎',
  category: 'basteln',
  minAge: 3,
  minutes: 30,
  items: ['Karton', 'Alufolie', 'Farbe', 'Pinsel', 'Leim'],
  tags: ['allein'],
  order: 550,
  steps: [
    'Nehmt eine Schuhschachtel und bemalt sie wie eine Piratenkiste: braun mit goldenen Beschlägen aus Alufolie.',
    'Klebt Steine, Muscheln oder Knöpfe als Edelsteine darauf.',
    'Schreibt den Namen des Kindes auf den Deckel.',
    'Darin dürfen die kleinen Schätze des Kindes wohnen.',
  ],
  learn: 'Gestalten und einen eigenen Ort für Kostbarkeiten schaffen.',
})
