import { defineGame } from '../types'

export default defineGame({
  id: 'papiermache',
  title: 'Pappmaché-Schale',
  emoji: '🥣',
  category: 'basteln',
  minAge: 4,
  minutes: 40,
  items: ['Zeitung', 'Leim', 'Ballon', 'Farbe', 'Pinsel'],
  tags: ['allein'],
  order: 470,
  steps: [
    'Reisst Zeitungspapier in kleine Streifen.',
    'Mischt Kleister oder verdünnten Leim und blast einen Ballon auf.',
    'Klebt Schicht um Schicht Papierstreifen auf die untere Hälfte des Ballons. Trocknen lassen, über Nacht.',
    'Lasst den Ballon platzen, schneidet den Rand gerade und bemalt eure Schale.',
  ],
  learn: 'Geduld und Formen aus Papier erschaffen.',
})
