import { defineGame } from '../types'

export default defineGame({
  id: 'rechengeschichten',
  title: 'Rechen-Geschichten',
  emoji: '🐻',
  category: 'lernen',
  minAge: 5,
  minutes: 15,
  items: ['Kuscheltier', 'Bausteine'],
  tags: ['gruppe', 'leise'],
  order: 980,
  steps: [
    'Erzählt eine kleine Geschichte mit Kuscheltieren: „Drei Bären gehen picknicken. Zwei Hasen kommen dazu.“',
    'Das Kind spielt die Geschichte mit den Tieren nach und zählt: Wie viele sind jetzt beim Picknick?',
    'Dann eine Geschichte mit Wegnehmen: „Einer muss nach Hause.“',
    'Zum Schluss erfindet das Kind eine Rechen-Geschichte für euch.',
  ],
  learn: 'Rechnen in Alltags-Geschichten verstehen.',
})
