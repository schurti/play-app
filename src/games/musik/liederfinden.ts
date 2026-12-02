import { defineGame } from '../types'

export default defineGame({
  id: 'liederfinden',
  title: 'Eigenes Lied erfinden',
  emoji: '🎶',
  category: 'musik',
  minAge: 4,
  minutes: 15,
  items: [],
  tags: ['gruppe'],
  order: 290,
  steps: [
    'Nehmt eine bekannte Melodie, zum Beispiel „Alle meine Entchen“.',
    'Erfindet einen neuen Text über etwas aus eurem Alltag: Zähneputzen, die Katze, den Znacht.',
    'Singt das Lied mehrmals und verbessert es.',
    'Nehmt es mit dem Handy auf und spielt es den Grosseltern vor.',
  ],
  learn: 'Sprache und Melodie verbinden, kreativ sein.',
})
