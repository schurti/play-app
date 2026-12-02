import { defineGame } from '../types'

export default defineGame({
  id: 'fingerstricken',
  title: 'Fingerstricken',
  emoji: '🧶',
  category: 'basteln',
  minAge: 5,
  minutes: 20,
  items: ['Wolle'],
  tags: ['allein', 'leise'],
  order: 750,
  steps: [
    'Legt Wolle zwischen Daumen und Zeigefinger und wickelt sie im Zickzack durch die Finger.',
    'Wickelt eine zweite Reihe darüber.',
    'Hebt bei jedem Finger die untere Schlaufe über die obere und über die Fingerspitze.',
    'Es entsteht eine lange Schnur – für ein Armband oder einen Schal fürs Kuscheltier.',
  ],
  learn: 'Feinmotorik und Ausdauer.',
})
