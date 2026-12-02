import { defineGame } from '../types'

export default defineGame({
  id: 'insektenhotel',
  title: 'Insekten-Hotel',
  emoji: '🐝',
  category: 'draussen',
  minAge: 5,
  minutes: 45,
  items: ['Verpackungen', 'Schnur', 'PET-Flasche'],
  tags: ['gruppe'],
  seasons: ['fruehling'],
  order: 630,
  steps: [
    'Schneidet eine PET-Flasche in der Mitte durch oder nehmt eine Konservendose.',
    'Füllt sie dicht mit hohlen Stängeln, Schilf, Bambusröhrchen, Zapfen und Holzstücken.',
    'Hängt das Hotel an einen sonnigen, regengeschützten Ort.',
    'Schaut in den nächsten Wochen nach: Wer zieht ein?',
  ],
  learn: 'Insekten helfen und beobachten.',
})
