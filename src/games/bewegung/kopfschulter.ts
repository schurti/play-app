import { defineGame } from '../types'

export default defineGame({
  id: 'kopfschulter',
  title: 'Kopf, Schulter, Knie und Fuss',
  emoji: '🧒',
  category: 'bewegung',
  minAge: 2,
  minutes: 5,
  items: [],
  tags: ['gruppe'],
  order: 690,
  steps: [
    'Singt das Lied „Kopf, Schulter, Knie und Fuss, Knie und Fuss“ und tippt jeden Körperteil an.',
    'Dann geht es weiter: „Augen, Ohren, Nase, Mund“.',
    'Jede Runde wird schneller!',
    'Lasst einmal ein Wort weg und summt nur – wer tippt trotzdem richtig?',
  ],
  learn: 'Körperteile benennen, Rhythmus und Reaktion.',
})
