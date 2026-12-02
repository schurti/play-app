import { defineGame } from '../types'

export default defineGame({
  id: 'einsviele',
  title: 'Eins, viele',
  emoji: '🍎',
  category: 'sprache',
  minAge: 4,
  minutes: 10,
  items: ['Obst', 'Bausteine'],
  tags: ['gruppe', 'leise'],
  order: 330,
  steps: [
    'Ihr zeigt ein Ding: „Ein Apfel.“ Dann legt ihr mehrere hin: „Viele …?“',
    'Das Kind ergänzt: „Äpfel!“',
    'Probiert knifflige Wörter: Maus – Mäuse, Buch – Bücher, Kind – Kinder, Auto – Autos.',
    'Gibt es Wörter, die gleich bleiben? Löffel – Löffel!',
  ],
  learn: 'Mehrzahl-Formen bilden.',
})
