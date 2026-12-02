import { defineGame } from '../types'

export default defineGame({
  id: 'lampion',
  title: 'Papier-Lampion',
  emoji: '🏮',
  category: 'basteln',
  minAge: 4,
  minutes: 30,
  items: ['Papier', 'Stifte', 'Leim', 'Schnur'],
  tags: ['gruppe'],
  seasons: ['sommer'],
  occasions: ['august'],
  order: 810,
  steps: [
    'Das Kind bemalt ein Blatt Papier bunt – mit Schweizerkreuzen, Sternen oder Feuerwerk.',
    'Faltet das Blatt der Länge nach in der Mitte.',
    'Schneidet von der Falte her viele Schlitze hinein, ohne bis zum Rand zu schneiden.',
    'Auffalten, zu einer Röhre rollen und zusammenkleben. Ein Papierstreifen oben wird der Henkel.',
    'Mit einer Schnur aufhängen oder am 1. August mit einem LED-Teelicht spazieren tragen.',
  ],
  learn: 'Schneiden, Falten und ein Schweizer Brauch.',
  variants:
    'Aus einem alten Glas mit Seidenpapier wird ein Lampion, der lange hält.',
  adultNote:
    'Echte Kerzen gehören nicht in Papier-Lampions – nehmt ein LED-Teelicht.',
})
