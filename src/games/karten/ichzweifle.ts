import { defineGame } from '../types'

export default defineGame({
  id: 'ichzweifle',
  title: 'Ich zweifle!',
  emoji: '😑',
  category: 'karten',
  minAge: 6,
  minutes: 15,
  items: ['Spielkarten'],
  tags: ['gruppe'],
  order: 240,
  steps: [
    'Verteilt alle Karten. Reihum legt jeder verdeckt eine oder mehrere Karten in die Mitte und sagt dazu: „Zwei Asse“, beim Nächsten „Zwei Zweier“ und so weiter.',
    'Man darf flunkern!',
    'Wer glaubt, dass jemand lügt, ruft „Ich zweifle!“ Die Karten werden aufgedeckt.',
    'Wer gelogen hat oder falsch gezweifelt hat, nimmt den ganzen Stapel. Wer zuerst keine Karten mehr hat, gewinnt.',
  ],
  learn: 'Pokerface, Zählen und Menschen lesen.',
})
