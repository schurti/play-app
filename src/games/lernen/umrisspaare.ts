import { defineGame } from '../types'

export default defineGame({
  id: 'umrisspaare',
  title: 'Umriss-Paare',
  emoji: '✏️',
  category: 'lernen',
  minAge: 3,
  minutes: 15,
  items: ['Papier', 'Stifte', 'Löffel', 'Becher'],
  tags: ['allein', 'leise'],
  order: 970,
  steps: [
    'Legt Küchensachen auf ein grosses Papier: Löffel, Becher, Schere, Schlüssel, Gabel.',
    'Fahrt mit einem Stift rund um jeden Gegenstand und nehmt ihn wieder weg.',
    'Mischt die Gegenstände. Das Kind legt jedes Ding genau auf seinen Umriss.',
    'Schwieriger: Umrisse von Dingen, die sich ähnlich sehen, wie Teelöffel und Esslöffel.',
  ],
  learn: 'Genaues Hinschauen und Formen vergleichen.',
})
