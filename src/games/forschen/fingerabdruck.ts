import { defineGame } from '../types'

export default defineGame({
  id: 'fingerabdruck',
  title: 'Fingerabdruck-Detektiv',
  emoji: '🔍',
  category: 'forschen',
  minAge: 5,
  minutes: 20,
  items: ['Papier', 'Stifte', 'Klebeband', 'Lupe'],
  tags: ['gruppe'],
  order: 390,
  steps: [
    'Malt mit einem weichen Bleistift eine dunkle Fläche auf Papier.',
    'Reibt einen Finger darauf und drückt ihn auf ein Stück Klebeband. Klebt das Band auf weisses Papier.',
    'Schaut die Abdrücke mit der Lupe an: Bogen, Schlaufe oder Wirbel?',
    'Ein Glas wurde angefasst – wer war es? Vergleicht die Spuren!',
  ],
  learn: 'Genau vergleichen und Einzigartigkeit entdecken.',
})
