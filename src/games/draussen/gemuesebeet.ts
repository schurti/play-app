import { defineGame } from '../types'

export default defineGame({
  id: 'gemuesebeet',
  title: 'Mein eigenes Beet',
  emoji: '🥕',
  category: 'draussen',
  minAge: 3,
  minutes: 30,
  items: ['Wasser', 'Eimer'],
  tags: ['allein'],
  seasons: ['fruehling', 'sommer'],
  order: 420,
  steps: [
    'Gebt dem Kind ein kleines Stück Garten oder einen grossen Blumentopf auf dem Balkon.',
    'Sät leichte Sorten: Radieschen, Erbsen, Sonnenblumen, Rüebli.',
    'Das Kind giesst regelmässig und schaut täglich nach.',
    'Ernten und zusammen essen!',
  ],
  learn: 'Verantwortung übernehmen und sehen, woher das Essen kommt.',
})
