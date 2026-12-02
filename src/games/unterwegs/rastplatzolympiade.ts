import { defineGame } from '../types'

export default defineGame({
  id: 'rastplatzolympiade',
  title: 'Rastplatz-Olympiade',
  emoji: '🏅',
  category: 'unterwegs',
  minAge: 3,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 350,
  steps: [
    'Bei jedem Halt auf einer langen Autofahrt gibt es eine kurze Disziplin.',
    'Rennen bis zum Baum, Hampelmänner, auf einem Bein stehen, Weitsprung.',
    'Notiert die Ergebnisse im Handy.',
    'Am Ziel gibt es eine Siegerehrung.',
  ],
  learn: 'Bewegung als Pause auf langen Reisen.',
})
