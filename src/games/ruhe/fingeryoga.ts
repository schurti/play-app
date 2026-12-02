import { defineGame } from '../types'

export default defineGame({
  id: 'fingeryoga',
  title: 'Finger-Yoga',
  emoji: '🖐️',
  category: 'ruhe',
  minAge: 3,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 570,
  steps: [
    'Formt mit den Fingern Tiere: Hase (zwei Finger hoch), Schnecke (Faust mit Daumen), Vogel (Hände verschränkt, Daumen als Kopf).',
    'Haltet jede Figur, während ihr dreimal ruhig atmet.',
    'Tippt jede Fingerspitze an den Daumen und sagt dazu „Ich – bin – ganz – ruhig“.',
    'Perfekt fürs Wartezimmer oder vor dem Einschlafen.',
  ],
  learn: 'Feinmotorik und Beruhigung.',
})
