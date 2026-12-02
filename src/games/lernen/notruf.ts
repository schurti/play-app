import { defineGame } from '../types'

export default defineGame({
  id: 'notruf',
  title: 'Notruf üben',
  emoji: '🚑',
  category: 'lernen',
  minAge: 4,
  minutes: 10,
  items: ['Handy', 'Kuscheltier'],
  tags: ['gruppe'],
  order: 910,
  steps: [
    'Lernt die Notrufnummern: 144 Sanität, 118 Feuerwehr, 117 Polizei.',
    'Das Kuscheltier ist hingefallen! Das Kind „ruft“ mit einem ausgeschalteten Handy an.',
    'Übt die wichtigsten Sätze: Wer ruft an? Wo bin ich? Was ist passiert?',
    'Ihr seid am anderen Ende und stellt Fragen.',
  ],
  learn: 'Im Notfall richtig Hilfe holen.',
  adultNote:
    'Nur mit ausgeschaltetem oder Spielzeug-Telefon üben und erklären, dass man die Nummer nur im echten Notfall wählt.',
})
