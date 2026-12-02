import { defineGame } from '../types'

export default defineGame({
  id: 'gaehnen',
  title: 'Gähn-Kette',
  emoji: '🥱',
  category: 'ruhe',
  minAge: 3,
  minutes: 5,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 450,
  steps: [
    'Am Abend sitzt die Familie zusammen.',
    'Eine Person beginnt mit einem grossen, langsamen Gähnen und streckt sich.',
    'Wer angesteckt wird, gähnt auch. Kann man sich wehren?',
    'Jedes Gähnen wird langsamer und leiser – bis alle bereit fürs Bett sind.',
  ],
  learn: 'Lustiges Ritual, um müde zu werden.',
})
