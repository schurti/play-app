import { defineGame } from '../types'

export default defineGame({
  id: 'naturputzete',
  title: 'Natur-Putzete',
  emoji: '🗑️',
  category: 'draussen',
  minAge: 4,
  minutes: 30,
  items: ['Eimer'],
  tags: ['gruppe'],
  order: 780,
  steps: [
    'Nehmt Handschuhe, einen Eimer und eine Greifzange mit in den Park, an den See oder in den Wald.',
    'Sammelt Abfall, der nicht in die Natur gehört.',
    'Zählt am Schluss: Wie viele Flaschen, Papiere, Plastikteile?',
    'Sprecht darüber, was mit dem Abfall in der Natur passiert und wie lange er bleibt.',
  ],
  learn: 'Verantwortung für die Umwelt übernehmen.',
  adultNote: 'Scherben und Spritzen nur von Erwachsenen aufheben lassen.',
})
