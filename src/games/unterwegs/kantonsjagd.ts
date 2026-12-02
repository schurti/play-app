import { defineGame } from '../types'

export default defineGame({
  id: 'kantonsjagd',
  title: 'Kantone sammeln',
  emoji: '🚗',
  category: 'unterwegs',
  minAge: 5,
  minutes: 30,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 180,
  steps: [
    'Schreibt die Kürzel der Kantone auf ein Blatt: ZH, BE, LU, GR, TI …',
    'Auf der Fahrt sucht ihr die Kantonskürzel auf den Nummernschildern.',
    'Jeder neue Kanton wird abgehakt. Wo liegt er auf der Schweizerkarte?',
    'Wer entdeckt einen seltenen Kanton oder ein ausländisches Auto?',
  ],
  learn: 'Die Kantone der Schweiz kennenlernen.',
})
