import { defineGame } from '../types'

export default defineGame({
  id: 'zeitungsbauch',
  title: 'Zeitungs-Bauch',
  emoji: '📰',
  category: 'bewegung',
  minAge: 4,
  minutes: 10,
  items: ['Zeitung'],
  tags: ['gruppe'],
  order: 840,
  steps: [
    'Jedes Kind legt sich eine ausgebreitete Zeitungsseite auf den Bauch.',
    'Ohne die Zeitung festzuhalten, rennt es los. Der Fahrtwind hält sie fest!',
    'Wer zu langsam wird, verliert die Zeitung.',
    'Schafft ihr es durch den ganzen Flur oder Garten?',
  ],
  learn: 'Schnell laufen und den Luftdruck spüren.',
})
