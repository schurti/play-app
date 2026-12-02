import { defineGame } from '../types'

export default defineGame({
  id: 'jodeln',
  title: 'Jodeln lernen',
  emoji: '🏔️',
  category: 'musik',
  minAge: 5,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 330,
  steps: [
    'Hört euch einen Jodel an. Was ist besonders daran?',
    'Übt den Sprung zwischen tiefer Bruststimme und hoher Kopfstimme: „Jo – dl“, „Ho – lo“.',
    'Singt einfache Silben: „Hol-di-ri-di-ä“, „Jo-ho-di-ri“.',
    'Am besten draussen, wo es ein Echo gibt!',
  ],
  learn: 'Stimme entdecken und Schweizer Musiktradition kennenlernen.',
})
