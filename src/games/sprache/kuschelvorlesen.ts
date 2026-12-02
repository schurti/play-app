import { defineGame } from '../types'

export default defineGame({
  id: 'kuschelvorlesen',
  title: 'Vorlese-Stunde für Kuscheltiere',
  emoji: '📚',
  category: 'sprache',
  minAge: 3,
  minutes: 15,
  items: ['Bücher', 'Kuscheltier', 'Kissen'],
  tags: ['allein', 'leise'],
  order: 440,
  steps: [
    'Das Kind setzt alle Kuscheltiere in einen Kreis auf Kissen.',
    'Es ist die Bibliothekarin und „liest“ ein Bilderbuch vor – auch ohne lesen zu können, nur mit den Bildern.',
    'Die Kuscheltiere stellen Fragen (ihr sprecht sie).',
    'Danach entscheiden die Kuscheltiere, welches Buch als Nächstes kommt.',
  ],
  learn: 'Erzählen anhand von Bildern und Freude an Büchern.',
})
