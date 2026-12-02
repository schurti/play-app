import { defineGame } from '../types'

export default defineGame({
  id: 'kopfoderzahl',
  title: 'Kopf oder Zahl?',
  emoji: '🪙',
  category: 'knobeln',
  minAge: 5,
  minutes: 10,
  items: ['Münzen', 'Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 390,
  steps: [
    'Werft eine Münze 20-mal und führt eine Strichliste: Kopf oder Zahl?',
    'Vorher schätzen: Was kommt öfter?',
    'Danach wettet jeder vor jedem Wurf. Kann man den nächsten Wurf vorhersagen?',
    'Vergleicht die Listen: Bei vielen Würfen wird es immer ungefähr halb-halb.',
  ],
  learn: 'Erste Erfahrungen mit Zufall und Wahrscheinlichkeit.',
})
