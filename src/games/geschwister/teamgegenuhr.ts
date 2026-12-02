import { defineGame } from '../types'

export default defineGame({
  id: 'teamgegenuhr',
  title: 'Gemeinsam gegen die Uhr',
  emoji: '⏱️',
  category: 'geschwister',
  minAge: 4,
  minutes: 15,
  items: ['Handy'],
  tags: ['gruppe'],
  order: 220,
  steps: [
    'Die Geschwister spielen zusammen gegen die Stoppuhr, nicht gegeneinander.',
    'Aufgaben: das Zimmer aufräumen, 50 Bausteine einsammeln, alle Schuhe paarweise ordnen.',
    'Startet die Zeit. Schaffen sie es gemeinsam unter fünf Minuten?',
    'Nächstes Mal versuchen sie, ihren eigenen Rekord zu brechen.',
  ],
  learn: 'Zusammenarbeiten statt streiten.',
})
