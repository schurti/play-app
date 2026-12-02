import { defineGame } from '../types'

export default defineGame({
  id: 'sprechblasen',
  title: 'Sprechblasen',
  emoji: '💬',
  category: 'sprache',
  minAge: 4,
  minutes: 15,
  items: ['Papier', 'Stifte', 'Klebeband', 'Kuscheltier'],
  tags: ['gruppe'],
  order: 430,
  steps: [
    'Schneidet Sprechblasen aus Papier aus.',
    'Setzt Kuscheltiere in eine Szene: beim Frühstück, beim Streit, beim Ausflug.',
    'Was sagen die Tiere? Das Kind diktiert oder schreibt die Sätze in die Sprechblasen.',
    'Klebt sie dazu und macht ein Foto wie in einem Comic.',
  ],
  learn: 'Gedanken und Gespräche von Figuren ausdrücken.',
})
