import { defineGame } from '../types'

export default defineGame({
  id: 'schneewasser',
  title: 'Wie viel Wasser ist im Schnee?',
  emoji: '🥶',
  category: 'forschen',
  minAge: 4,
  minutes: 15,
  items: ['Gläser', 'Stifte', 'Klebeband'],
  tags: ['allein'],
  seasons: ['winter'],
  order: 750,
  steps: [
    'Füllt ein Glas bis zum Rand mit lockerem Schnee und markiert die Höhe.',
    'Vermutet: Wie viel Wasser bleibt übrig, wenn der Schnee schmilzt?',
    'Lasst das Glas drinnen stehen und schaut immer wieder nach.',
    'Markiert den Wasserstand. Wie viel kleiner ist er?',
  ],
  learn: 'Schmelzen und Mengen vergleichen.',
})
