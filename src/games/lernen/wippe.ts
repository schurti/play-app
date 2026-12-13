import { defineGame } from '../types'

export default defineGame({
  id: 'wippe',
  title: 'Wippe',
  emoji: '⚖️',
  category: 'lernen',
  minAge: 2,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 1090,
  steps: [
    'Wählt oben das Alter. Die Aufgaben passen sich danach von selbst an.',
    'Die Kleinsten tippen an, was schwerer ist: der Elefant oder die Maus? Dann kippt die Wippe.',
    'Mit 5 Jahren legt ihr Klötze auf die Wippe, bis beide Seiten gleich schwer sind, und lasst sie dann los.',
    'Ab 6 Jahren rechnet ihr mit Bildern: Wiegt ein Apfel 2 Klötze, wie viel wiegen dann zwei Äpfel?',
  ],
  learn:
    'Gewichte vergleichen, Gleichgewicht verstehen und erste Gleichungen lösen.',
  adultNote:
    'Ein Spiel am Bildschirm: Danach baut ihr eine echte Waage aus einem Kleiderbügel.',
  tool: 'scale',
  realGame: 'waage',
})
