import { defineGame } from '../types'

export default defineGame({
  id: 'tuchjonglieren',
  title: 'Tücher-Jonglage',
  emoji: '🤹',
  category: 'bewegung',
  minAge: 4,
  minutes: 10,
  items: ['Tuch'],
  tags: ['allein'],
  order: 830,
  steps: [
    'Nehmt ein leichtes Tuch – Seidentücher oder Halstücher fliegen langsam.',
    'Werft es hoch, klatscht einmal in die Hände und fangt es wieder.',
    'Dann mit zwei Tüchern: abwechselnd werfen und fangen.',
    'Profis versuchen es mit drei Tüchern oder mit zusammengerollten Socken.',
  ],
  learn: 'Koordination, Rhythmus und Geduld.',
})
