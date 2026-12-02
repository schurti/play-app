import { defineGame } from '../types'

export default defineGame({
  id: 'beatbox',
  title: 'Beatbox',
  emoji: '🎤',
  category: 'musik',
  minAge: 5,
  minutes: 10,
  items: [],
  tags: ['allein', 'gruppe'],
  order: 350,
  steps: [
    'Übt drei Grundgeräusche mit dem Mund: „B“ für die Bass-Trommel, „Ts“ für das Becken, „K“ für die kleine Trommel.',
    'Setzt sie zusammen: B – Ts – K – Ts.',
    'Wird es schneller? Klappt es mit einem Lied dazu?',
    'Eine Person beatboxt, die andere singt oder rappt darüber.',
  ],
  learn: 'Rhythmus mit der Stimme erzeugen.',
})
