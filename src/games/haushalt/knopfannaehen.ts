import { defineGame } from '../types'

export default defineGame({
  id: 'knopfannaehen',
  title: 'Knopf annähen',
  emoji: '🧵',
  category: 'haushalt',
  minAge: 6,
  minutes: 20,
  items: ['Kleider'],
  tags: ['allein', 'leise'],
  order: 320,
  steps: [
    'Wählt einen grossen Knopf und ein Stück Stoff oder ein altes Kleidungsstück.',
    'Fädelt einen dicken Faden in eine Nadel mit grossem Öhr und macht einen Knoten.',
    'Stecht von unten durch ein Loch, oben durch das nächste wieder hinunter. Mehrmals wiederholen.',
    'Hinten verknoten – der Knopf hält!',
  ],
  learn: 'Feinmotorik und eine echte Alltags-Fähigkeit.',
  adultNote: 'Am Anfang eine stumpfe Sticknadel nehmen und dabei bleiben.',
})
