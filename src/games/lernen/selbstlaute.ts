import { defineGame } from '../types'

export default defineGame({
  id: 'selbstlaute',
  title: 'Lieder mit nur einem Laut',
  emoji: '🔤',
  category: 'lernen',
  minAge: 5,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 1040,
  steps: [
    'Singt ein bekanntes Lied, zum Beispiel „Alle meine Entchen“.',
    'Ersetzt jetzt alle Selbstlaute durch A: „Alla maina Antchan“.',
    'Dann mit E, I, O und U. Welche Version ist am lustigsten?',
    'Wer schafft eine ganze Strophe ohne Fehler?',
  ],
  learn: 'Selbstlaute hören und Sprache bewusst verändern.',
})
