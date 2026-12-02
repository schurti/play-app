import { defineGame } from '../types'

export default defineGame({
  id: 'trickfilm',
  title: 'Trickfilm mit Bausteinen',
  emoji: '🎬',
  category: 'bauen',
  minAge: 6,
  minutes: 45,
  items: ['Bausteine', 'Handy'],
  tags: ['gruppe'],
  order: 320,
  steps: [
    'Installiert eine Stop-Motion-App.',
    'Stellt das Handy fest hin und baut eine Szene mit Figuren aus Bausteinen.',
    'Bewegt die Figuren ein kleines Stück, Foto, wieder ein kleines Stück, Foto …',
    'Nach vielen Bildern spielt ihr den Film ab: Die Figuren laufen von allein!',
  ],
  learn: 'Geduld, Planen und wie Trickfilme entstehen.',
})
