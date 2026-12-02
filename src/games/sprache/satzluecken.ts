import { defineGame } from '../types'

export default defineGame({
  id: 'satzluecken',
  title: 'Satz-Lücken',
  emoji: '🕳️',
  category: 'sprache',
  minAge: 3,
  minutes: 10,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 450,
  steps: [
    'Ihr fangt einen Satz an und hört mitten drin auf: „Der Hund bellt, die Katze …“',
    'Das Kind ergänzt das Ende: „… miaut!“',
    'Weiter: „Im Winter ist es kalt, im Sommer …“, „Mit dem Löffel isst man Suppe, mit der Gabel …“',
    'Mit Quatsch-Enden wird es lustig. Dann fängt das Kind die Sätze an.',
  ],
  learn: 'Sätze verstehen, Zusammenhänge erkennen und vervollständigen.',
})
