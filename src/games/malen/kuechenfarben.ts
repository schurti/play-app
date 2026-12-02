import { defineGame } from '../types'

export default defineGame({
  id: 'kuechenfarben',
  title: 'Farben aus der Küche',
  emoji: '🍵',
  category: 'malen',
  minAge: 4,
  minutes: 25,
  items: ['Gewürze', 'Wasser', 'Becher', 'Pinsel', 'Papier'],
  tags: ['allein'],
  order: 520,
  steps: [
    'Mischt in Bechern Farben aus der Küche: Kurkuma mit Wasser (gelb), Randensaft (rot), Kaffee (braun), Spinatwasser (grün).',
    'Das Kind malt damit ein Bild.',
    'Wie riechen die Farben? Welche ist am kräftigsten?',
    'Vergleicht mit gekaufter Farbe.',
  ],
  learn: 'Natürliche Farbstoffe entdecken.',
  adultNote: 'Kurkuma und Randen färben stark – alte Kleider anziehen.',
})
