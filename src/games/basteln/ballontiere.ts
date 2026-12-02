import { defineGame } from '../types'

export default defineGame({
  id: 'ballontiere',
  title: 'Ballon-Tiere',
  emoji: '🐕',
  category: 'basteln',
  minAge: 6,
  minutes: 20,
  items: ['Ballon'],
  tags: ['allein', 'gruppe'],
  order: 790,
  steps: [
    'Besorgt lange Modellierballone und eine kleine Pumpe.',
    'Pumpt einen Ballon auf und lasst am Ende ein Stück frei.',
    'Dreht Blasen ab: drei für Kopf und Ohren, zwei für die Vorderbeine, eine für den Körper, zwei für die Hinterbeine.',
    'Verdreht die Teile miteinander – fertig ist der Hund!',
  ],
  learn: 'Fingerfertigkeit und Formen.',
  adultNote: 'Geplatzte Ballonreste sofort wegräumen.',
})
