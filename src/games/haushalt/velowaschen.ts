import { defineGame } from '../types'

export default defineGame({
  id: 'velowaschen',
  title: 'Velo-Waschtag',
  emoji: '🚲',
  category: 'haushalt',
  minAge: 4,
  minutes: 30,
  items: ['Eimer', 'Schwamm', 'Spülmittel', 'Wasser'],
  tags: ['gruppe'],
  place: 'draussen',
  seasons: ['fruehling', 'sommer'],
  order: 200,
  steps: [
    'Füllt einen Eimer mit warmem Wasser und etwas Spülmittel.',
    'Schrubbt Velo, Trottinett und Laufrad mit Schwamm und Bürste.',
    'Spült mit Wasser ab und trocknet mit einem alten Tuch.',
    'Ein Erwachsener ölt die Kette. Pumpt die Reifen auf und prüft die Klingel.',
  ],
  learn: 'Sorge tragen zu eigenen Sachen.',
})
