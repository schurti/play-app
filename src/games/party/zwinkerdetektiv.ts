import { defineGame } from '../types'

export default defineGame({
  id: 'zwinkerdetektiv',
  title: 'Zwinker-Detektiv',
  emoji: '😎',
  category: 'party',
  minAge: 6,
  minutes: 15,
  items: ['Papier'],
  tags: ['gruppe', 'leise'],
  order: 270,
  steps: [
    'Faltet Zettel – auf einem steht „Zwinkerer“, auf einem „Detektiv“, auf den anderen nichts. Jeder zieht einen.',
    'Der Detektiv zeigt sich. Alle sitzen im Kreis und schauen sich an.',
    'Der Zwinkerer zwinkert heimlich jemandem zu. Wer angezwinkert wird, zählt still bis drei und legt sich hin: „Erwischt!“',
    'Der Detektiv muss den Zwinkerer entlarven, bevor alle liegen.',
  ],
  learn: 'Beobachten, Pokerface und Kombinieren.',
})
