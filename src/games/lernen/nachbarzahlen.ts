import { defineGame } from '../types'

export default defineGame({
  id: 'nachbarzahlen',
  title: 'Nachbar-Zahlen',
  emoji: '🔢',
  category: 'lernen',
  minAge: 5,
  minutes: 10,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'gruppe'],
  order: 890,
  steps: [
    'Schreibt die Zahlen 1 bis 20 auf Zettel und legt sie als Strasse aus.',
    'Jede Zahl wohnt in einem Haus. Zieht drei Zettel heraus und dreht sie um.',
    'Wer wohnt in den leeren Häusern? Das Kind sagt, welche Zahl fehlt, und legt sie zurück.',
    'Dann: „Wer sind die Nachbarn der 12?“',
  ],
  learn: 'Vorgänger und Nachfolger von Zahlen kennen.',
})
