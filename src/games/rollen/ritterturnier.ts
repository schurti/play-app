import { defineGame } from '../types'

export default defineGame({
  id: 'ritterturnier',
  title: 'Ritter-Turnier',
  emoji: '🐴',
  category: 'rollen',
  minAge: 4,
  minutes: 20,
  items: ['Kleiderbügel', 'Socken', 'Karton'],
  tags: ['gruppe'],
  order: 360,
  steps: [
    'Jedes Kind bekommt ein Steckenpferd – ein Besen oder Kissen geht auch.',
    'Hängt Ringe aus Karton oder Socken an Schnüren auf.',
    'Die Ritter reiten heran und versuchen, mit einem Stab oder Kochlöffel einen Ring aufzuspiessen.',
    'Wer die meisten Ringe hat, wird zum Ritter geschlagen.',
  ],
  learn: 'Geschicklichkeit, Zielen und Rollenspiel.',
})
