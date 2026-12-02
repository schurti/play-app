import { defineGame } from '../types'

export default defineGame({
  id: 'worttreppe',
  title: 'Wort-Treppe',
  emoji: '🪜',
  category: 'papier',
  minAge: 6,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 480,
  steps: [
    'Beginnt oben mit einem Buchstaben: A.',
    'Jede Stufe hat einen Buchstaben mehr: AU, AUS, HAUS, HAUSE.',
    'Das Kind darf Buchstaben dazusetzen, aber nichts umstellen.',
    'Wer baut die höchste Treppe? Probiert auch andere Start-Buchstaben.',
  ],
  learn: 'Wörter verändern und Buchstaben bewusst setzen.',
})
