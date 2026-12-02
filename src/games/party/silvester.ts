import { defineGame } from '../types'

export default defineGame({
  id: 'silvester',
  title: 'Kinder-Silvester',
  emoji: '🎆',
  category: 'party',
  minAge: 4,
  minutes: 30,
  items: ['Papier', 'Stifte', 'Ballon'],
  tags: ['gruppe'],
  seasons: ['winter'],
  occasions: ['silvester'],
  order: 420,
  steps: [
    'Feiert das neue Jahr schon am frühen Abend – mit einer Uhr, die ihr auf 12 stellt.',
    'Jeder schreibt oder malt einen Wunsch für das neue Jahr und steckt ihn in einen Ballon.',
    'Zählt gemeinsam rückwärts von 10 bis 0.',
    '„Prosit Neujahr!“ – Ballone platzen lassen und Wünsche vorlesen.',
  ],
  learn: 'Jahreswechsel verstehen und Wünsche formulieren.',
})
