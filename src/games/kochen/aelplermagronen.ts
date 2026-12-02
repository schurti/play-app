import { defineGame } from '../types'

export default defineGame({
  id: 'aelplermagronen',
  title: 'Älplermagronen',
  emoji: '🧀',
  category: 'kochen',
  minAge: 4,
  minutes: 40,
  items: ['Nudeln', 'Kartoffel', 'Töpfe', 'Obst'],
  tags: ['gruppe'],
  order: 450,
  steps: [
    'Das Kind schält und würfelt gekochte Kartoffeln.',
    'Kocht Hörnli oder Magronen zusammen mit den Kartoffeln.',
    'Schichtet alles mit geriebenem Käse und etwas Rahm in eine Form.',
    'Dazu gibt es Apfelmus – wer hat es selbst gekocht?',
  ],
  learn: 'Ein Alpengericht kennenlernen und mithelfen.',
  adultNote: 'Kochen und Abgiessen übernehmen die Erwachsenen.',
})
