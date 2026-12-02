import { defineGame } from '../types'

export default defineGame({
  id: 'fuessetanzen',
  title: 'Auf Papas Füssen tanzen',
  emoji: '👣',
  category: 'bewegung',
  minAge: 2,
  minutes: 5,
  items: [],
  tags: ['gruppe'],
  order: 780,
  steps: [
    'Das Kind stellt sich mit beiden Füssen auf die Füsse eines Erwachsenen.',
    'Haltet euch an den Händen und tanzt zur Musik durch das Zimmer.',
    'Vorwärts, rückwärts, seitwärts, drehen!',
    'Wenn das Kind will, darf es führen und die Richtung sagen.',
  ],
  learn: 'Rhythmus, Gleichgewicht und Nähe.',
  tool: 'dance',
})
