import { defineGame } from '../types'

export default defineGame({
  id: 'gesternheute',
  title: 'Gestern, heute, morgen',
  emoji: '🕐',
  category: 'lernen',
  minAge: 4,
  minutes: 10,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 900,
  steps: [
    'Beim Znacht erzählt jedes Familienmitglied: Was habe ich gestern gemacht? Was heute? Was mache ich morgen?',
    'Spielt dann ein Rate-Spiel: Ihr nennt etwas, das Kind sagt, ob es gestern, heute oder morgen war.',
    'Mit „vorgestern“ und „übermorgen“ wird es knifflig.',
  ],
  learn: 'Zeitbegriffe verstehen und richtig verwenden.',
})
