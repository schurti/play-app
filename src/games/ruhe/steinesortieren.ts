import { defineGame } from '../types'

export default defineGame({
  id: 'steinesortieren',
  title: 'Steine sortieren',
  emoji: '🪨',
  category: 'ruhe',
  minAge: 3,
  minutes: 15,
  items: ['Teller', 'Wasser'],
  tags: ['allein', 'leise'],
  order: 470,
  steps: [
    'Sammelt auf einem Spaziergang kleine Steine.',
    'Wascht sie in einer Schüssel – nass leuchten die Farben!',
    'Das Kind sortiert sie auf Tellern: nach Grösse, Farbe, glatt oder rau.',
    'Legt eine lange Reihe vom kleinsten bis zum grössten.',
  ],
  learn: 'Vergleichen, Ordnen und zur Ruhe kommen.',
})
