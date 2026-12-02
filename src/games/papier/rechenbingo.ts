import { defineGame } from '../types'

export default defineGame({
  id: 'rechenbingo',
  title: 'Rechen-Bingo',
  emoji: '🔢',
  category: 'papier',
  minAge: 6,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 450,
  steps: [
    'Jeder zeichnet ein Gitter mit 3 mal 3 Feldern und schreibt beliebige Zahlen von 2 bis 12 hinein.',
    'Ein Erwachsener ruft Rechnungen: „3 plus 4!“',
    'Wer das Ergebnis auf seinem Blatt hat, streicht es durch.',
    'Wer zuerst eine Reihe hat, ruft „Bingo!“',
  ],
  learn: 'Kopfrechnen schnell und mit Spass üben.',
})
