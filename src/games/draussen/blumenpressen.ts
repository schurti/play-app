import { defineGame } from '../types'

export default defineGame({
  id: 'blumenpressen',
  title: 'Blumen pressen',
  emoji: '🌸',
  category: 'draussen',
  minAge: 4,
  minutes: 20,
  items: ['Bücher', 'Küchenpapier', 'Papier', 'Leim'],
  tags: ['allein', 'leise'],
  seasons: ['fruehling', 'sommer'],
  order: 430,
  steps: [
    'Sammelt flache Blüten und Blätter: Stiefmütterchen, Gänseblümchen, Farn.',
    'Legt sie zwischen zwei Lagen Küchenpapier in ein dickes Buch.',
    'Beschwert das Buch mit weiteren Büchern und wartet eine Woche.',
    'Klebt die gepressten Blumen auf Karten oder in ein Herbarium.',
  ],
  learn: 'Pflanzen genau betrachten und Natur bewahren.',
})
