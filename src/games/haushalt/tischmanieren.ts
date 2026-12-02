import { defineGame } from '../types'

export default defineGame({
  id: 'tischmanieren',
  title: 'Restaurant-Etikette',
  emoji: '🍴',
  category: 'haushalt',
  minAge: 4,
  minutes: 20,
  items: ['Teller', 'Löffel', 'Tuch'],
  tags: ['gruppe'],
  order: 360,
  steps: [
    'Spielt ein vornehmes Restaurant am eigenen Tisch: weisses Tuch, Serviette, Besteck.',
    'Übt zusammen: Serviette auf die Knie, mit vollem Mund nicht sprechen, „Bitte“ und „Danke“.',
    'Das Kind ist der Kellner und achtet darauf, dass alle höflich sind.',
    'Zum Schluss lobt jeder jemanden für ein besonders gutes Benehmen.',
  ],
  learn: 'Tischmanieren spielerisch üben.',
})
