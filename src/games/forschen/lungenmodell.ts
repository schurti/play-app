import { defineGame } from '../types'

export default defineGame({
  id: 'lungenmodell',
  title: 'Lungen-Modell',
  emoji: '😮‍💨',
  category: 'forschen',
  minAge: 6,
  minutes: 25,
  items: ['PET-Flasche', 'Ballon', 'Strohhalme', 'Gummibänder'],
  tags: ['gruppe'],
  order: 590,
  steps: [
    'Schneidet den Boden einer kleinen PET-Flasche ab.',
    'Stülpt einen Ballon über einen Strohhalm und steckt ihn durch den Deckel in die Flasche.',
    'Schneidet einen zweiten Ballon auf und spannt ihn über die offene Unterseite.',
    'Zieht unten an der Haut: Der Ballon in der Flasche füllt sich mit Luft. So atmet die Lunge!',
  ],
  learn: 'Wie die Atmung funktioniert.',
})
