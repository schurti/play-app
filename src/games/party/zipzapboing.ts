import { defineGame } from '../types'

export default defineGame({
  id: 'zipzapboing',
  title: 'Zip-Zap-Boing',
  emoji: '⚡',
  category: 'party',
  minAge: 6,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 330,
  steps: [
    'Alle stehen im Kreis. Mit „Zip!“ und einer Handbewegung schickt man die Energie zum Nachbarn.',
    'Mit „Zap!“ und Zeigen schickt man sie quer durch den Kreis zu irgendwem.',
    'Mit „Boing!“ und hochgestreckten Händen prallt sie zurück.',
    'Wer zögert oder falsch reagiert, macht eine Runde Hampelmann. Es wird immer schneller!',
  ],
  learn: 'Konzentration, Reaktion und Gruppenenergie.',
})
