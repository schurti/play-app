import { defineGame } from '../types'

export default defineGame({
  id: 'sitzturnen',
  title: 'Sitz-Turnen',
  emoji: '🪑',
  category: 'unterwegs',
  minAge: 3,
  minutes: 5,
  items: [],
  tags: ['gruppe'],
  order: 330,
  steps: [
    'Lange Fahrt? Macht Turnübungen im Sitzen.',
    'Schultern kreisen, Füsse wackeln, Zehen einkrallen, Hände ausschütteln.',
    'Macht euch so gross wie möglich und dann ganz klein.',
    'Ein Erwachsener sagt an – dann darf das Kind ansagen.',
  ],
  learn: 'Bewegung auch auf engem Raum.',
})
