import { defineGame } from '../types'

export default defineGame({
  id: 'fasnacht',
  title: 'Fasnachts-Umzug',
  emoji: '🎭',
  category: 'party',
  minAge: 3,
  minutes: 30,
  items: ['Kleider', 'Töpfe', 'Papier'],
  tags: ['gruppe'],
  seasons: ['winter'],
  occasions: ['fasnacht'],
  order: 400,
  steps: [
    'Verkleidet euch mit allem, was ihr findet: Masken, Hüte, alte Kleider.',
    'Macht Lärm mit Töpfen, Löffeln und Rasseln wie eine Guggenmusik.',
    'Zieht mit einem Umzug durch die Wohnung oder den Garten.',
    'Werft zum Schluss selbst geschnittenes Konfetti!',
  ],
  learn: 'Schweizer Brauchtum erleben und Fantasie ausleben.',
})
