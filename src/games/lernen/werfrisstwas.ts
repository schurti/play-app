import { defineGame } from '../types'

export default defineGame({
  id: 'werfrisstwas',
  title: 'Wer frisst was?',
  emoji: '🥕',
  category: 'lernen',
  minAge: 3,
  minutes: 10,
  items: ['Kuscheltier', 'Obst', 'Teller'],
  tags: ['gruppe'],
  order: 750,
  steps: [
    'Stellt Kuscheltiere in eine Reihe und legt Teller vor sie.',
    'Bereitet echte oder gemalte Futter-Sachen vor: Rüebli, Nüsse, Gras, Fisch, Banane.',
    'Das Kind füttert jedes Tier mit dem, was es wirklich frisst.',
    'Lustige Fehler erlaubt: Was würde passieren, wenn der Hase Fisch frisst?',
  ],
  learn: 'Wissen über Tiere und ihre Nahrung.',
})
