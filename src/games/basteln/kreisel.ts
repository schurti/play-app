import { defineGame } from '../types'

export default defineGame({
  id: 'kreisel',
  title: 'Karton-Kreisel',
  emoji: '🎨',
  category: 'basteln',
  minAge: 4,
  minutes: 15,
  items: ['Karton', 'Stifte'],
  tags: ['allein', 'gruppe'],
  order: 580,
  steps: [
    'Schneidet einen Kreis aus festem Karton, so gross wie eine Tasse.',
    'Bemalt ihn mit Spiralen, Streifen oder Farbfeldern.',
    'Steckt einen kurzen Bleistift durch die Mitte.',
    'Dreht den Kreisel: Wie verändern sich die Farben? Wessen Kreisel dreht am längsten?',
  ],
  learn: 'Farbwirkung in Bewegung entdecken.',
  variants:
    'Rot, Gelb und Blau auf eine Scheibe malen: Was seht ihr beim Drehen?',
})
