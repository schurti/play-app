import { defineGame } from '../types'

export default defineGame({
  id: 'luftgitarre',
  title: 'Luftgitarren-Show',
  emoji: '🎸',
  category: 'musik',
  minAge: 3,
  minutes: 10,
  items: ['Handy'],
  tags: ['gruppe'],
  order: 450,
  steps: [
    'Spielt ein Lied mit viel Gitarre, Schlagzeug oder Klavier.',
    'Jeder spielt ein unsichtbares Instrument – so echt wie möglich!',
    'Wechselt die Instrumente bei jedem Refrain.',
    'Eine Jury vergibt Punkte für die beste Show.',
  ],
  learn: 'Instrumente heraushören und Rhythmus spüren.',
})
