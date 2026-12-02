import { defineGame } from '../types'

export default defineGame({
  id: 'mondphasen',
  title: 'Mondphasen',
  emoji: '🌙',
  category: 'forschen',
  minAge: 5,
  minutes: 15,
  items: ['Taschenlampe', 'Ball'],
  tags: ['gruppe', 'leise'],
  order: 570,
  steps: [
    'Macht das Zimmer dunkel. Eine Lampe ist die Sonne.',
    'Das Kind hält einen hellen Ball auf einem Stab vor sich: Das ist der Mond, der Kopf ist die Erde.',
    'Es dreht sich langsam im Kreis und schaut den Ball an.',
    'Voll, halb, schmal, verschwunden – genau wie der echte Mond! Schaut am Abend nach, welche Phase gerade ist.',
  ],
  learn: 'Warum der Mond seine Form ändert.',
})
