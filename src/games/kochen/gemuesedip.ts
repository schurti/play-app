import { defineGame } from '../types'

export default defineGame({
  id: 'gemuesedip',
  title: 'Gemüse-Dip und Rohkost-Blumen',
  emoji: '🥒',
  category: 'kochen',
  minAge: 3,
  minutes: 20,
  items: ['Teller', 'Salz', 'Gewürze', 'Schüssel'],
  tags: ['gruppe'],
  order: 280,
  steps: [
    'Schneidet Gurken, Rüebli, Peperoni und Kohlrabi in Stängel und Scheiben.',
    'Das Kind legt sie auf einem Teller als Blume: Gurkenscheiben als Blüte, Rüebli als Stiel, Salat als Blätter.',
    'Rührt Quark oder Joghurt mit Kräutern und Salz zu einem Dip.',
    'Tunken und knabbern!',
  ],
  learn: 'Gemüse kreativ und gesund zubereiten.',
  adultNote:
    'Das Schneiden übernimmt ein Erwachsener oder das Kind nimmt ein Kindermesser.',
})
