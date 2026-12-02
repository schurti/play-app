import { defineGame } from '../types'

export default defineGame({
  id: 'bachspringen',
  title: 'Über den Bach',
  emoji: '💧',
  category: 'bewegung',
  minAge: 3,
  minutes: 10,
  items: ['Schnur'],
  tags: ['gruppe'],
  place: 'beides',
  order: 790,
  steps: [
    'Legt zwei Schnüre parallel auf den Boden: Das ist der Bach.',
    'Alle springen nacheinander über den Bach, ohne ins Wasser zu treten.',
    'Nach jeder Runde wird der Bach ein bisschen breiter.',
    'Wer landet im Wasser? Dann gibt es nasse Füsse – und man darf es nochmals versuchen.',
  ],
  learn: 'Absprung, Weite einschätzen und Landen.',
})
