import { defineGame } from '../types'

export default defineGame({
  id: 'schlafenderdrache',
  title: 'Der schlafende Drache',
  emoji: '🐉',
  category: 'bewegung',
  minAge: 4,
  minutes: 15,
  items: ['Tuch', 'Kuscheltier'],
  tags: ['gruppe', 'leise'],
  order: 560,
  steps: [
    'Ein Kind ist der Drache: Es sitzt mit verbundenen Augen auf einem Stuhl. Unter dem Stuhl liegt sein Schatz.',
    'Die anderen schleichen nacheinander heran und versuchen, den Schatz zu holen.',
    'Hört der Drache ein Geräusch, zeigt er in die Richtung und faucht. Wer getroffen wird, muss zurück.',
    'Wer den Schatz erobert, wird der nächste Drache.',
  ],
  learn: 'Leises Bewegen, Körperkontrolle und genaues Hinhören.',
})
