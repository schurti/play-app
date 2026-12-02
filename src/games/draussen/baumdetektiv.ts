import { defineGame } from '../types'

export default defineGame({
  id: 'baumdetektiv',
  title: 'Welcher Baum ist das?',
  emoji: '🍂',
  category: 'draussen',
  minAge: 5,
  minutes: 30,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 490,
  steps: [
    'Sammelt Blätter von verschiedenen Bäumen.',
    'Vergleicht: gezackt oder glatt? Gross oder klein? Nadel oder Blatt?',
    'Bestimmt die Bäume mit einem Buch oder einer App: Eiche, Buche, Ahorn, Tanne, Kastanie.',
    'Zeichnet eine Karte mit „euren“ Bäumen im Quartier.',
  ],
  learn: 'Bäume unterscheiden und Merkmale vergleichen.',
})
