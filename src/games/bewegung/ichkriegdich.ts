import { defineGame } from '../types'

export default defineGame({
  id: 'ichkriegdich',
  title: 'Ich krieg dich!',
  emoji: '🐾',
  category: 'bewegung',
  minAge: 1,
  maxAge: 3,
  minutes: 5,
  items: [],
  tags: ['gruppe'],
  order: 700,
  steps: [
    'Geht auf alle Viere und sagt laut: „Ich krieg dich, ich krieg dich!“',
    'Krabbelt langsam hinter dem Kind her, das davonkrabbelt oder -läuft.',
    'Wenn ihr es erwischt: kitzeln oder knuddeln.',
    'Dann darf das Kind euch jagen.',
  ],
  learn: 'Krabbeln, Laufen und Spass an der Bewegung.',
})
