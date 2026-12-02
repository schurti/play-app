import { defineGame } from '../types'

export default defineGame({
  id: 'ballonaufgaben',
  title: 'Ballon-Aufgaben',
  emoji: '🎈',
  category: 'party',
  minAge: 4,
  minutes: 20,
  items: ['Ballon', 'Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 390,
  steps: [
    'Schreibt lustige Aufgaben auf Zettel: „Hüpf auf einem Bein!“ „Sing ein Lied!“ „Mach eine Grimasse!“',
    'Steckt jeden Zettel in einen Ballon und blast ihn auf.',
    'Reihum darf jedes Kind einen Ballon zum Platzen bringen – draufsitzen oder stampfen.',
    'Die Aufgabe im Ballon wird sofort erfüllt.',
  ],
  learn: 'Überraschung, Mut und Spass.',
  adultNote: 'Ballonreste sofort einsammeln.',
})
