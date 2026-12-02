import { defineGame } from '../types'

export default defineGame({
  id: 'blindbauen',
  title: 'Blind bauen',
  emoji: '🙈',
  category: 'bauen',
  minAge: 4,
  minutes: 15,
  items: ['Bausteine', 'Tuch'],
  tags: ['gruppe'],
  order: 240,
  steps: [
    'Ein Kind bekommt die Augen verbunden.',
    'Es baut aus fünf bis zehn Steinen einen Turm oder ein Haus – nur mit Tasten.',
    'Die anderen dürfen helfen, aber nur mit Worten: „Etwas mehr nach links!“',
    'Augen auf: Sieht es aus wie geplant?',
  ],
  learn: 'Tastsinn, Raumvorstellung und Kommunikation.',
})
