import { defineGame } from '../types'

export default defineGame({
  id: 'pfeifen',
  title: 'Pfeifen und Schnipsen',
  emoji: '😗',
  category: 'musik',
  minAge: 5,
  minutes: 10,
  items: [],
  tags: ['allein'],
  order: 360,
  steps: [
    'Spitzt die Lippen, als würdet ihr eine Kerze ausblasen, und blast ganz sanft.',
    'Bewegt die Zunge leicht. Kommt ein Ton?',
    'Wer schon pfeifen kann, pfeift ein Lied. Wer errät es?',
    'Dazu: Schnipsen üben! Daumen und Mittelfinger aneinanderreiben und abrutschen lassen.',
  ],
  learn: 'Neue Fertigkeiten mit Geduld lernen.',
})
