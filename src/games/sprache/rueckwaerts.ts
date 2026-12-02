import { defineGame } from '../types'

export default defineGame({
  id: 'rueckwaerts',
  title: 'Rückwärts-Wörter',
  emoji: '🔄',
  category: 'sprache',
  minAge: 6,
  minutes: 10,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe', 'leise'],
  order: 420,
  steps: [
    'Sprecht kurze Wörter rückwärts: Ei wird „iE“, Oma wird „Amo“.',
    'Manche Wörter bleiben gleich: Anna, Otto, Uhu, Ebbe. Findet noch mehr!',
    'Sprecht Namen rückwärts: Wie heisst du rückwärts?',
    'Wer kann einen ganzen kleinen Satz rückwärts sagen?',
  ],
  learn: 'Laute und Buchstaben bewusst wahrnehmen.',
})
