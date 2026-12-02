import { defineGame } from '../types'

export default defineGame({
  id: 'fenstergeschichten',
  title: 'Wer wohnt da?',
  emoji: '🏡',
  category: 'unterwegs',
  minAge: 5,
  minutes: 15,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 190,
  steps: [
    'Schaut im Zug oder Auto aus dem Fenster auf Häuser, Bauernhöfe und Menschen.',
    'Wählt ein Haus und erfindet: Wer wohnt da? Wie heissen sie? Was essen sie heute zum Znacht?',
    'Die nächste Person erzählt etwas über das nächste Haus.',
    'Vielleicht kennen sich die Leute aus den Häusern sogar?',
  ],
  learn: 'Fantasie und Erzählen beim Beobachten.',
})
