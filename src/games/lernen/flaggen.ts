import { defineGame } from '../types'

export default defineGame({
  id: 'flaggen',
  title: 'Flaggen-Detektiv',
  emoji: '🏁',
  category: 'lernen',
  minAge: 5,
  minutes: 20,
  items: ['Papier', 'Stifte', 'Handy'],
  tags: ['gruppe'],
  order: 1020,
  steps: [
    'Schaut euch Flaggen von Ländern an: Schweiz, Italien, Japan, Brasilien, Kanada.',
    'Was sieht man darauf? Kreuz, Kreis, Sterne, Blatt?',
    'Malt einige ab und ratet gegenseitig: Welches Land ist das?',
    'Erfindet eine eigene Flagge für eure Familie oder euer Quartier.',
  ],
  learn: 'Länder kennen und Symbole vergleichen.',
})
