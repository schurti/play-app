import { defineGame } from '../types'

export default defineGame({
  id: 'einundzwanzig',
  title: 'Einundzwanzig',
  emoji: '🧮',
  category: 'karten',
  minAge: 6,
  minutes: 15,
  items: ['Spielkarten', 'Bohnen'],
  tags: ['gruppe'],
  order: 300,
  steps: [
    'Ass zählt 1, Bilder zählen 10, alle anderen ihre Zahl.',
    'Jeder bekommt eine Karte und darf weitere ziehen, um möglichst nahe an 21 zu kommen.',
    'Wer über 21 kommt, hat verloren.',
    'Wer am nächsten an 21 ist, gewinnt eine Bohne. Wer hat nach zehn Runden die meisten Bohnen?',
  ],
  learn: 'Kopfrechnen und Risiko abwägen.',
})
