import { defineGame } from '../types'

export default defineGame({
  id: 'abzaehlverse',
  title: 'Abzählverse',
  emoji: '☝️',
  category: 'sprache',
  minAge: 3,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 390,
  steps: [
    'Lernt einen Abzählvers: „Ene, mene, muh – und raus bist du!“',
    'Stellt euch im Kreis auf. Bei jeder Silbe zeigt jemand auf das nächste Kind.',
    'Wer beim letzten Wort dran ist, ist raus – oder darf das nächste Spiel beginnen.',
    'Sammelt weitere Verse bei Grosseltern und Freunden.',
  ],
  learn: 'Silben sprechen, Rhythmus und Verse auswendig lernen.',
})
