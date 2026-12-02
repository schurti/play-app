import { defineGame } from '../types'

export default defineGame({
  id: 'familienumfrage',
  title: 'Familien-Umfrage',
  emoji: '📝',
  category: 'lernen',
  minAge: 5,
  minutes: 20,
  items: ['Papier', 'Stifte', 'Bausteine'],
  tags: ['gruppe'],
  order: 820,
  steps: [
    'Das Kind denkt sich eine Frage aus: Was ist dein Lieblingsessen? Hund oder Katze?',
    'Es fragt alle in der Familie und Besuch – auch per Telefon.',
    'Für jede Antwort kommt ein Baustein auf den passenden Turm.',
    'Welcher Turm ist am höchsten? Das Kind erzählt das Ergebnis beim Znacht.',
  ],
  learn: 'Daten sammeln, zählen und vergleichen.',
})
