import { defineGame } from '../types'

export default defineGame({
  id: 'mengenfischen',
  title: 'Mengen-Fischen',
  emoji: '🐟',
  category: 'lernen',
  minAge: 2,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 1070,
  steps: [
    'Wählt oben das Alter. Die Aufgaben passen sich danach von selbst an.',
    'Die Kleinsten fangen Fische und zählen laut mit, Grössere vergleichen Teiche und erkennen Mengen auf einen Blick.',
    'Ab 6 Jahren wird mit den Fischen gerechnet: dazu, weg und bis 10 auffüllen.',
    'Nach sechs Aufgaben ist die Runde fertig, dann geht es in echt weiter.',
  ],
  learn:
    'Zählen, Mengen vergleichen und auf einen Blick erfassen, erstes Rechnen.',
  adultNote:
    'Ein Spiel am Bildschirm: Spielt die kurze Runde gemeinsam und zählt danach echte Dinge.',
  tool: 'fish',
  realGame: 'zahlen',
})
