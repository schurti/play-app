import { defineGame } from '../types'

export default defineGame({
  id: 'langeweileglas',
  title: 'Langeweile-Glas',
  emoji: '🫙',
  category: 'gefuehle',
  minAge: 4,
  minutes: 20,
  items: ['Gläser', 'Papier', 'Stifte'],
  tags: ['allein'],
  order: 410,
  steps: [
    'Sammelt gemeinsam Ideen für Momente, in denen es langweilig ist: bauen, malen, ein Buch anschauen, einen Brief schreiben.',
    'Schreibt oder malt jede Idee auf einen Zettel und faltet ihn.',
    'Füllt alle Zettel in ein Glas.',
    'Wenn das Kind sagt „Mir ist langweilig“, zieht es einen Zettel.',
  ],
  learn: 'Langeweile aushalten und selbst Ideen finden.',
})
