import { defineGame } from '../types'

export default defineGame({
  id: 'fehlerfeier',
  title: 'Fehler-Feier',
  emoji: '🎉',
  category: 'gefuehle',
  minAge: 4,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 280,
  steps: [
    'Beim Znacht erzählt jeder einen Fehler, den er heute gemacht hat.',
    'Alle klatschen und rufen „Juhu, ein Fehler!“',
    'Fragt dann: Was hast du daraus gelernt? Was machst du nächstes Mal anders?',
    'Erwachsene machen es vor – auch sie machen Fehler.',
  ],
  learn: 'Fehler als Teil des Lernens annehmen.',
})
