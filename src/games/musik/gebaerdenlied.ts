import { defineGame } from '../types'

export default defineGame({
  id: 'gebaerdenlied',
  title: 'Lieder mit Gebärden',
  emoji: '🙌',
  category: 'musik',
  minAge: 2,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 410,
  steps: [
    'Wählt ein Lied, das das Kind kennt: „Häschen in der Grube“ oder „Es regnet“.',
    'Erfindet für jedes wichtige Wort eine Bewegung: Hase = zwei Finger als Ohren, Regen = Finger zappeln nach unten.',
    'Singt und zeigt gleichzeitig.',
    'Dann nur noch die Gebärden zeigen – erkennt das Kind das Lied?',
  ],
  learn: 'Wörter mit Bewegungen verknüpfen und Lieder merken.',
})
