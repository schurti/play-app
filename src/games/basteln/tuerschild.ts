import { defineGame } from '../types'

export default defineGame({
  id: 'tuerschild',
  title: 'Türschild',
  emoji: '🚪',
  category: 'basteln',
  minAge: 4,
  minutes: 20,
  items: ['Karton', 'Stifte', 'Schnur'],
  tags: ['allein'],
  order: 770,
  steps: [
    'Schneidet ein Schild aus Karton mit einem Loch für den Türgriff.',
    'Auf die eine Seite schreibt das Kind seinen Namen und malt sein Lieblingstier.',
    'Auf die andere Seite: „Bitte nicht stören!“ oder „Ich schlafe“.',
    'Hängt das Schild an die Zimmertür.',
  ],
  learn: 'Den eigenen Raum gestalten und Schreiben üben.',
})
