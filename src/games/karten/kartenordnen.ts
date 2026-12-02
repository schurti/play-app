import { defineGame } from '../types'

export default defineGame({
  id: 'kartenordnen',
  title: 'Karten-Ordnen-Rennen',
  emoji: '🔢',
  category: 'karten',
  minAge: 4,
  minutes: 10,
  items: ['Spielkarten'],
  tags: ['gruppe'],
  order: 280,
  steps: [
    'Jeder bekommt die Karten von Ass bis 10 in einer Farbe, gut gemischt.',
    'Auf „Los!“ legt jeder seine Karten so schnell wie möglich der Reihe nach.',
    'Wer fertig ist, ruft „Stopp!“ Stimmt die Reihenfolge?',
    'Schwieriger: rückwärts ordnen oder nur gerade Zahlen.',
  ],
  learn: 'Zahlenreihe bis 10 sicher beherrschen.',
})
