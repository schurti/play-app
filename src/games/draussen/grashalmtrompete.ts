import { defineGame } from '../types'

export default defineGame({
  id: 'grashalmtrompete',
  title: 'Grashalm-Trompete',
  emoji: '🎺',
  category: 'draussen',
  minAge: 5,
  minutes: 10,
  items: [],
  tags: ['allein'],
  seasons: ['fruehling', 'sommer'],
  order: 610,
  steps: [
    'Sucht einen breiten, glatten Grashalm.',
    'Klemmt ihn straff zwischen die beiden Daumen, die Hände wie zum Beten.',
    'Blast kräftig in den Spalt zwischen den Daumen.',
    'Es quietscht und trötet! Wer kann am lautesten oder höchsten?',
  ],
  learn: 'Ausprobieren und mit Natur Musik machen.',
})
