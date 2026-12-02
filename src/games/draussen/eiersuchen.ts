import { defineGame } from '../types'

export default defineGame({
  id: 'eiersuchen',
  title: 'Ostereier-Suche',
  emoji: '🐣',
  category: 'draussen',
  minAge: 2,
  minutes: 30,
  items: ['Ei', 'Eierkarton'],
  tags: ['gruppe'],
  seasons: ['fruehling'],
  occasions: ['ostern'],
  order: 680,
  steps: [
    'Färbt oder bemalt hart gekochte Eier – oder nehmt Schoggi-Eier.',
    'Ein Erwachsener versteckt sie im Garten oder Park: unter Blättern, in Astgabeln, hinter Steinen.',
    'Die Kinder suchen mit Körbchen oder Eierkartons.',
    'Wer ist ein „heisser“ Sucher? Erwachsene helfen mit „warm“ und „kalt“.',
  ],
  learn: 'Suchen, Zählen und Frühlingsfreude.',
})
