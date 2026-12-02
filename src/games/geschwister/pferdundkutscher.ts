import { defineGame } from '../types'

export default defineGame({
  id: 'pferdundkutscher',
  title: 'Pferd und Kutscher',
  emoji: '🐎',
  category: 'geschwister',
  minAge: 3,
  minutes: 10,
  items: ['Schnur', 'Tuch'],
  tags: ['gruppe'],
  order: 230,
  steps: [
    'Ein Kind ist das Pferd: Es bekommt eine Schnur oder ein Tuch als Zügel um den Bauch.',
    'Das andere ist der Kutscher und hält die Zügel hinten.',
    'Der Kutscher lenkt: Zügel links ziehen = links, beide ziehen = stopp, „Hü!“ = los.',
    'Fahrt einen Parcours durch die Wohnung. Dann wird getauscht.',
  ],
  learn: 'Kommunikation, Rücksicht und Bewegung zu zweit.',
})
