import { defineGame } from '../types'

export default defineGame({
  id: 'rollenadvent',
  title: 'Adventskalender aus Rollen',
  emoji: '🎄',
  category: 'basteln',
  minAge: 4,
  minutes: 60,
  items: ['WC-Rollen', 'Papier', 'Stifte', 'Leim', 'Schnur'],
  tags: ['gruppe'],
  seasons: ['winter'],
  occasions: ['advent'],
  order: 500,
  steps: [
    'Sammelt 24 WC-Rollen.',
    'Verschliesst ein Ende mit Papier, füllt eine kleine Überraschung oder einen Zettel mit einer Aktivität hinein und verschliesst das andere Ende.',
    'Bemalt und nummeriert die Rollen von 1 bis 24.',
    'Klebt sie zu einem Tannenbaum zusammen oder hängt sie an eine Schnur.',
  ],
  learn: 'Zählen, Vorfreude und gemeinsames Gestalten.',
})
