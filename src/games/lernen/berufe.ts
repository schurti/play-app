import { defineGame } from '../types'

export default defineGame({
  id: 'berufe',
  title: 'Wer braucht was?',
  emoji: '👷',
  category: 'lernen',
  minAge: 3,
  minutes: 15,
  items: ['Löffel', 'Pinsel', 'Kleider'],
  tags: ['gruppe'],
  order: 1000,
  steps: [
    'Legt Gegenstände bereit: Kochlöffel, Pinsel, Stethoskop, Schraubenzieher, Brief, Schere.',
    'Fragt: Wer braucht das bei der Arbeit? Köchin, Maler, Ärztin, Mechaniker, Pöstlerin, Coiffeur.',
    'Das Kind ordnet zu und spielt kurz vor, was diese Person macht.',
    'Welche Berufe kennt ihr aus der Familie?',
  ],
  learn: 'Berufe und ihre Werkzeuge kennenlernen.',
})
