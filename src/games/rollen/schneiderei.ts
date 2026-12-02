import { defineGame } from '../types'

export default defineGame({
  id: 'schneiderei',
  title: 'Schneiderei',
  emoji: '🧵',
  category: 'rollen',
  minAge: 4,
  minutes: 30,
  items: ['Schnur', 'Kleider', 'Tuch', 'Kuscheltier'],
  tags: ['gruppe'],
  order: 510,
  steps: [
    'Das Kind ist Schneiderin. Mit einer Schnur nimmt es Mass bei Kuscheltieren und Familienmitgliedern.',
    'Es schreibt oder malt die Masse auf.',
    'Aus Tüchern, Socken und Stoffresten „schneidert“ es Kleider für die Kuscheltiere – mit Klammern und Bändern.',
    'Anprobe und Modenschau zum Schluss.',
  ],
  learn: 'Messen, Gestalten und Rollenspiel.',
})
