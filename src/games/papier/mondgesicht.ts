import { defineGame } from '../types'

export default defineGame({
  id: 'mondgesicht',
  title: 'Punkt, Punkt, Komma, Strich',
  emoji: '🌙',
  category: 'papier',
  minAge: 3,
  minutes: 10,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 510,
  steps: [
    'Sprecht den Vers und zeichnet dazu: „Punkt, Punkt, Komma, Strich – fertig ist das Mondgesicht.“',
    'Ein Kreis darum, Ohren, Haare: Fertig ist das Gesicht!',
    'Erfindet eigene Zeichen-Verse für ein Haus, eine Katze oder ein Auto.',
    'Wer zeichnet beim Vers mit geschlossenen Augen?',
  ],
  learn: 'Formen zeichnen mit Sprechversen.',
  tool: 'draw',
})
