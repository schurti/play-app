import { defineGame } from '../types'

export default defineGame({
  id: 'wasserfilter',
  title: 'Wasser-Filter',
  emoji: '🫗',
  category: 'forschen',
  minAge: 5,
  minutes: 30,
  items: ['PET-Flasche', 'Watte', 'Gläser', 'Wasser'],
  tags: ['gruppe'],
  order: 610,
  steps: [
    'Schneidet den Boden einer PET-Flasche ab und stellt sie mit dem Deckel nach unten (Deckel ab) in ein Glas.',
    'Füllt Schichten hinein: Watte, feiner Sand, grober Sand, Kies.',
    'Macht schmutziges Wasser mit Erde und Blättern.',
    'Giesst es oben hinein. Wie sieht es unten aus?',
  ],
  learn: 'Wie Wasser gereinigt wird.',
  adultNote: 'Das gefilterte Wasser nicht trinken – es ist nicht keimfrei.',
})
