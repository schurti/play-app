import { defineGame } from '../types'

export default defineGame({
  id: 'beschlagenesfenster',
  title: 'Bilder am beschlagenen Fenster',
  emoji: '🪟',
  category: 'unterwegs',
  minAge: 3,
  minutes: 10,
  items: [],
  tags: ['allein'],
  seasons: ['herbst', 'winter'],
  order: 320,
  steps: [
    'Wenn die Scheiben im Bus, Zug oder Auto beschlagen sind, haucht auch noch drauf.',
    'Malt mit dem Finger Bilder, Muster und Buchstaben.',
    'Spielt „Drei in einer Reihe“ auf dem Fenster.',
    'Was passiert mit den Bildern, wenn es wieder warm wird?',
  ],
  learn: 'Malen, Feinmotorik und kleines Wetter-Wissen.',
})
