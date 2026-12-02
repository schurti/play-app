import { defineGame } from '../types'

export default defineGame({
  id: 'hotel',
  title: 'Kuscheltier-Hotel',
  emoji: '🏨',
  category: 'rollen',
  minAge: 4,
  minutes: 30,
  items: ['Kuscheltier', 'Kissen', 'Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 430,
  steps: [
    'Macht aus Kissen und Decken Zimmer für die Kuscheltiere.',
    'Das Kind ist an der Rezeption: Es begrüsst die Gäste, verteilt Zimmerschlüssel aus Papier und erklärt die Zeiten fürs Frühstück.',
    'Es bringt den Gästen Frühstück aufs Zimmer und erfüllt Wünsche.',
    'Am Schluss gibt es eine Rechnung und eine Bewertung mit Sternen.',
  ],
  learn: 'Höflichkeit, Organisation und Dienstleistung erleben.',
})
