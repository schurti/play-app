import { defineGame } from '../types'

export default defineGame({
  id: 'tombola',
  title: 'Tombola',
  emoji: '🎁',
  category: 'party',
  minAge: 4,
  minutes: 20,
  items: ['Papier', 'Stifte', 'Becher'],
  tags: ['gruppe'],
  order: 290,
  steps: [
    'Sammelt kleine Preise: Sticker, Ballone, Kreiden, Süsses.',
    'Schreibt Nummern auf Zettel – zu jedem Preis gehört eine Nummer, dazu gibt es Nieten.',
    'Faltet die Zettel und legt sie in einen Becher.',
    'Jeder Gast zieht ein Los. Das Kind ist der Glücksfee und verteilt die Preise.',
  ],
  learn: 'Zahlen lesen, Spannung und Teilen.',
})
