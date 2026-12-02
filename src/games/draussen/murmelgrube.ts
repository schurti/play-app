import { defineGame } from '../types'

export default defineGame({
  id: 'murmelgrube',
  title: 'Murmel-Grube',
  emoji: '🔵',
  category: 'draussen',
  minAge: 5,
  minutes: 20,
  items: ['Murmeln'],
  tags: ['gruppe'],
  order: 510,
  steps: [
    'Grabt mit dem Absatz eine kleine Mulde in festen Sand oder Erde.',
    'Zieht in etwa drei Schritten Abstand eine Linie.',
    'Jeder schnippt oder rollt seine Murmeln Richtung Grube. Wer am nächsten ist, darf zuerst.',
    'Wer eine Murmel mit dem Finger in die Grube schnippt, gewinnt sie. Spielt um die Wette – oder freundlich ohne Gewinnen.',
  ],
  learn: 'Feinmotorik, Zielen und Fairness.',
})
