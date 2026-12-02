import { defineGame } from '../types'

export default defineGame({
  id: 'minigolf',
  title: 'Wohnungs-Minigolf',
  emoji: '🏁',
  category: 'bewegung',
  minAge: 4,
  minutes: 25,
  items: ['Ball', 'Becher', 'Bücher', 'WC-Rollen'],
  tags: ['allein', 'gruppe'],
  order: 630,
  steps: [
    'Legt Becher auf die Seite: Das sind die Löcher.',
    'Baut mit Büchern, Rollen und Kissen Hindernisse: Rampen, Tunnel, Kurven.',
    'Nehmt einen Besen oder Kochlöffel als Schläger und einen kleinen Ball.',
    'Zählt die Schläge pro Bahn und schreibt sie auf.',
  ],
  learn: 'Kraft dosieren, Zielen und Bahnen planen.',
})
