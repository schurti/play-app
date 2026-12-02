import { defineGame } from '../types'

export default defineGame({
  id: 'gewitter',
  title: 'Gewitter mit Händen',
  emoji: '⛈️',
  category: 'musik',
  minAge: 3,
  minutes: 5,
  items: [],
  tags: ['gruppe'],
  order: 380,
  steps: [
    'Alle sitzen im Kreis. Eine Person macht vor, die anderen machen nach.',
    'Leichter Wind: Hände reiben. Erste Tropfen: Finger schnipsen. Regen: auf die Oberschenkel klopfen.',
    'Platzregen: mit den Füssen trampeln. Donner: einmal kräftig klatschen.',
    'Dann wird das Gewitter rückwärts wieder leiser, bis nur noch der Wind bleibt.',
  ],
  learn: 'Gemeinsames Klangbild, Dynamik und Zusammenspiel.',
})
