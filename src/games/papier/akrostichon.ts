import { defineGame } from '../types'

export default defineGame({
  id: 'akrostichon',
  title: 'Namens-Gedicht',
  emoji: '✍️',
  category: 'papier',
  minAge: 6,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 560,
  steps: [
    'Schreibt einen Namen senkrecht auf: L – E – A.',
    'Zu jedem Buchstaben findet das Kind ein Wort oder einen kurzen Satz: Lustig, Ehrlich, Abenteuerlustig.',
    'Malt Bilder dazu.',
    'Schenkt das Gedicht der Person, deren Namen ihr verwendet habt.',
  ],
  learn: 'Wörter finden und Schreiben üben.',
})
