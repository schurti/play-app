import { defineGame } from '../types'

export default defineGame({
  id: 'menschenknoten',
  title: 'Menschen-Knoten',
  emoji: '🪢',
  category: 'party',
  minAge: 5,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 230,
  steps: [
    'Mindestens sechs Personen stehen eng im Kreis und schliessen die Augen.',
    'Jeder streckt die Hände in die Mitte und greift zwei andere Hände – nicht vom direkten Nachbarn.',
    'Augen auf: Ihr seid ein grosser Knoten!',
    'Löst ihn, ohne loszulassen: drübersteigen, drunter durchkriechen, drehen. Wird es ein Kreis?',
  ],
  learn: 'Zusammenarbeit, Absprache und Geduld.',
})
