import { defineGame } from '../types'

export default defineGame({
  id: 'wildkraeuter',
  title: 'Wildkräuter-Sammler',
  emoji: '🌿',
  category: 'draussen',
  minAge: 5,
  minutes: 30,
  items: ['Schüssel'],
  tags: ['gruppe'],
  seasons: ['fruehling'],
  order: 560,
  steps: [
    'Geht mit einem Erwachsenen, der die Pflanzen sicher kennt, auf Kräutersuche.',
    'Leichte Kräuter: Gänseblümchen, Löwenzahn, Brennnessel (mit Handschuhen!), Spitzwegerich, Bärlauch.',
    'Riecht, fühlt und vergleicht die Blätter.',
    'Zu Hause macht ihr daraus Kräuterquark, Tee oder einen Salat.',
  ],
  learn: 'Essbare Pflanzen kennen und achtsam sammeln.',
  adultNote:
    'Nur Pflanzen pflücken, die ein Erwachsener sicher bestimmen kann. Bärlauch hat giftige Doppelgänger.',
})
