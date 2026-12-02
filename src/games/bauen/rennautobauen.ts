import { defineGame } from '../types'

export default defineGame({
  id: 'rennautobauen',
  title: 'Rennauto-Werkstatt',
  emoji: '🏎️',
  category: 'bauen',
  minAge: 5,
  minutes: 30,
  items: ['Bausteine', 'Karton', 'Bücher'],
  tags: ['gruppe'],
  order: 360,
  steps: [
    'Jeder baut aus Bausteinen mit Rädern ein Auto.',
    'Legt einen Karton als Rampe auf einen Bücherstapel.',
    'Lasst die Autos hinunterrollen. Welches fährt am weitesten?',
    'Baut um: schwerer, leichter, länger, breiter – was macht ein Auto schnell?',
  ],
  learn: 'Konstruieren, Testen und Verbessern.',
})
