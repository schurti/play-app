import { defineGame } from '../types'

export default defineGame({
  id: 'klammertiere',
  title: 'Klammer-Tiere',
  emoji: '🐊',
  category: 'basteln',
  minAge: 4,
  minutes: 20,
  items: ['Klammern', 'Karton', 'Stifte', 'Leim'],
  tags: ['allein'],
  order: 640,
  steps: [
    'Malt auf Karton Tierköpfe mit grossem Maul: Krokodil, Hai, Drache.',
    'Schneidet sie aus und klebt den Oberkiefer auf die eine, den Unterkiefer auf die andere Seite einer Wäscheklammer.',
    'Drückt die Klammer: Das Maul geht auf und zu!',
    'Die Tiere fressen Papierschnipsel um die Wette.',
  ],
  learn: 'Schneiden, Kleben und Fingerkraft.',
})
