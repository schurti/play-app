import { defineGame } from '../types'

export default defineGame({
  id: 'parkhaus',
  title: 'Parkhaus bauen',
  emoji: '🚙',
  category: 'bauen',
  minAge: 4,
  minutes: 30,
  items: ['Karton', 'Spielzeugauto', 'Klebeband', 'Stifte'],
  tags: ['allein', 'gruppe'],
  order: 250,
  steps: [
    'Stapelt Schachteln oder Bücher zu mehreren Stockwerken.',
    'Baut aus Karton Rampen von Stock zu Stock.',
    'Malt Parkfelder mit Nummern und eine Schranke an der Einfahrt.',
    'Die Autos fahren ein, parkieren auf der richtigen Nummer und bezahlen bei der Ausfahrt.',
  ],
  learn: 'Planen, Statik und Zahlen zuordnen.',
})
