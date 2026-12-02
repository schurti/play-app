import { defineGame } from '../types'

export default defineGame({
  id: 'joghurtselber',
  title: 'Joghurt selber machen',
  emoji: '🥛',
  category: 'kochen',
  minAge: 5,
  minutes: 20,
  items: ['Gläser', 'Töpfe'],
  tags: ['gruppe'],
  order: 490,
  steps: [
    'Erwärmt einen Liter Milch auf etwa 40 Grad – so warm wie ein Bad.',
    'Rührt zwei Löffel Naturjoghurt hinein und füllt alles in saubere Gläser.',
    'Lasst die Gläser warm eingepackt in einer Decke über Nacht stehen.',
    'Am Morgen ist die Milch fest geworden! Mit Früchten oder Honig geniessen.',
  ],
  learn: 'Gute Bakterien bei der Arbeit erleben.',
  adultNote:
    'Die Milch erwärmt ein Erwachsener und prüft die Temperatur, bevor das Kind rührt.',
})
