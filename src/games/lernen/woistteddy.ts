import { defineGame } from '../types'

export default defineGame({
  id: 'woistteddy',
  title: 'Wo ist der Teddy?',
  emoji: '🧸',
  category: 'lernen',
  minAge: 2,
  minutes: 10,
  items: ['Kuscheltier', 'Karton'],
  tags: ['allein', 'gruppe'],
  order: 720,
  steps: [
    'Nehmt ein Kuscheltier und eine Schachtel.',
    'Setzt den Teddy in, auf, unter, hinter, neben oder vor die Schachtel und fragt: „Wo ist der Teddy?“',
    'Dann umgekehrt: Ihr sagt „Setz ihn unter den Tisch!“, das Kind macht es.',
    'Wer schon gut ist, versteckt den Teddy und beschreibt das Versteck nur mit Worten.',
  ],
  learn: 'Lage-Wörter verstehen und benutzen.',
})
