import { defineGame } from '../types'

export default defineGame({
  id: 'raeuberpoli',
  title: 'Räuber und Poli',
  emoji: '🚓',
  category: 'draussen',
  minAge: 5,
  minutes: 25,
  items: ['Kreide'],
  tags: ['gruppe'],
  order: 350,
  steps: [
    'Teilt euch in Räuber und Polizei. Zeichnet mit Kreide ein Gefängnis.',
    'Die Räuber bekommen einen Vorsprung und verstecken sich oder rennen davon.',
    'Die Polizei fängt die Räuber und bringt sie ins Gefängnis.',
    'Ein freier Räuber kann Gefangene durch Abklatschen befreien. Sind alle gefangen, wird getauscht.',
  ],
  learn: 'Taktik, Zusammenspiel und Ausdauer.',
})
