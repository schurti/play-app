import { defineGame } from '../types'

export default defineGame({
  id: 'daumentrick',
  title: 'Daumen-Zaubertrick',
  emoji: '👍',
  category: 'unterwegs',
  minAge: 4,
  minutes: 5,
  items: [],
  tags: ['gruppe'],
  order: 300,
  steps: [
    'Zeigt dem Kind den alten Trick: Den eigenen Daumen „abziehen“ und wieder ansetzen.',
    'Das Kind staunt – dann verratet ihr den Trick langsam.',
    'Es übt so lange, bis es den Trick selbst vorführen kann.',
    'Erfindet einen Zauberspruch dazu und führt ihn anderen Reisenden vor.',
  ],
  learn: 'Fingerfertigkeit und Auftreten.',
})
