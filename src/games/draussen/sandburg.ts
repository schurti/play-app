import { defineGame } from '../types'

export default defineGame({
  id: 'sandburg',
  title: 'Sandburg-Baumeister',
  emoji: '🏰',
  category: 'draussen',
  minAge: 3,
  minutes: 30,
  items: ['Eimer', 'Becher', 'Löffel', 'Wasser'],
  tags: ['gruppe'],
  seasons: ['sommer'],
  order: 530,
  steps: [
    'Am See oder im Sandkasten: Macht den Sand gut nass.',
    'Füllt Eimer und Becher fest und stürzt sie zu Türmen.',
    'Grabt einen Burggraben rundherum und füllt ihn mit Wasser.',
    'Verziert mit Muscheln, Steinen und Stöckchen. Wie hoch wird eure Burg?',
  ],
  learn: 'Formen, Statik und Zusammenarbeit.',
})
