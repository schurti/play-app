import { defineGame } from '../types'

export default defineGame({
  id: 'verdoppeln',
  title: 'Spiegel-Verdoppeln',
  emoji: '🪞',
  category: 'lernen',
  minAge: 5,
  minutes: 10,
  items: ['Spiegel', 'Bausteine'],
  tags: ['allein', 'leise'],
  order: 670,
  steps: [
    'Stellt einen Spiegel senkrecht auf den Tisch.',
    'Legt 2 Bausteine vor den Spiegel. Wie viele siehst du jetzt?',
    'Legt 3, dann 4, dann 5 hin. Das Kind sagt zuerst, wie viele es mit dem Spiegelbild sein werden.',
    'Zum Schluss umgekehrt: „Ich sehe 8 – wie viele liegen wirklich da?“',
  ],
  learn: 'Verdoppeln und halbieren mit Anschauung.',
})
