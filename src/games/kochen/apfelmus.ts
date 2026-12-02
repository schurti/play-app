import { defineGame } from '../types'

export default defineGame({
  id: 'apfelmus',
  title: 'Apfelmus kochen',
  emoji: '🍎',
  category: 'kochen',
  minAge: 4,
  minutes: 40,
  items: ['Obst', 'Töpfe', 'Wasser'],
  tags: ['gruppe'],
  seasons: ['herbst'],
  order: 270,
  steps: [
    'Schält und schneidet Äpfel in Stücke – das Kind entfernt das Kerngehäuse mit einem Löffel.',
    'Ab in den Topf mit wenig Wasser und einer Prise Zimt.',
    'Weich kochen lassen, dann mit einem Stampfer oder Stabmixer pürieren.',
    'Warm oder kalt zu Pfannkuchen, Joghurt oder Älplermagronen.',
  ],
  learn: 'Saisonale Früchte verarbeiten und Kochen erleben.',
  adultNote: 'Schneiden, Herd und Stabmixer übernehmen die Erwachsenen.',
})
