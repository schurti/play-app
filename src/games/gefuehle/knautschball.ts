import { defineGame } from '../types'

export default defineGame({
  id: 'knautschball',
  title: 'Knautsch-Ball',
  emoji: '🎈',
  category: 'gefuehle',
  minAge: 4,
  minutes: 15,
  items: ['Ballon', 'Mehl', 'PET-Flasche'],
  tags: ['allein'],
  order: 420,
  steps: [
    'Füllt mit einem Trichter aus einer PET-Flasche Mehl oder Maisstärke in einen Ballon.',
    'Knotet ihn gut zu. Wer will, malt ein Gesicht darauf.',
    'Wenn das Kind wütend oder angespannt ist, darf es den Ball fest drücken und kneten.',
    'Wie fühlen sich die Hände danach an?',
  ],
  learn: 'Anspannung über die Hände loslassen.',
})
