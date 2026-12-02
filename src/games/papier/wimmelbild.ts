import { defineGame } from '../types'

export default defineGame({
  id: 'wimmelbild',
  title: 'Wimmelbild zeichnen',
  emoji: '👀',
  category: 'papier',
  minAge: 5,
  minutes: 25,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'gruppe'],
  order: 380,
  steps: [
    'Das Kind zeichnet ein grosses, volles Bild: eine Stadt, ein Zoo oder ein Garten mit vielen Dingen.',
    'Dabei versteckt es fünf kleine Dinge: eine Maus, einen Schlüssel, einen Stern …',
    'Auf einen Zettel malt es die fünf gesuchten Dinge.',
    'Die Familie sucht im Wimmelbild. Wer findet alle?',
  ],
  learn: 'Genaues Zeichnen und Suchen.',
})
