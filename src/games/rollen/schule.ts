import { defineGame } from '../types'

export default defineGame({
  id: 'schule',
  title: 'Schule spielen',
  emoji: '🏫',
  category: 'rollen',
  minAge: 4,
  minutes: 25,
  items: ['Papier', 'Stifte', 'Bücher', 'Kuscheltier'],
  tags: ['gruppe'],
  order: 330,
  steps: [
    'Setzt Kuscheltiere in Reihen als Klasse.',
    'Das Kind ist Lehrerin oder Lehrer: Es zeigt Buchstaben, Zahlen oder ein Lied.',
    'Ihr seid ein frecher Schüler, der Fragen stellt.',
    'Es gibt Pause, Znüni und zum Schluss Hausaufgaben.',
  ],
  learn: 'Wissen weitergeben und Abläufe vom Schulalltag vorwegnehmen.',
})
