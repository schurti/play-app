import { defineGame } from '../types'

export default defineGame({
  id: 'staubsaugen',
  title: 'Krümel-Jagd',
  emoji: '🗑️',
  category: 'haushalt',
  minAge: 4,
  minutes: 15,
  items: ['Papier'],
  tags: ['allein'],
  order: 220,
  steps: [
    'Verteilt ein paar Papierschnipsel als „Krümel-Monster“ auf dem Boden.',
    'Das Kind darf mit dem Staubsauger oder einem Handstaubsauger auf Jagd gehen.',
    'Zeigt, wie man Bahnen fährt, damit nichts vergessen geht.',
    'Danach ist ein echtes Zimmer dran. Wer findet die Krümel unter dem Sofa?',
  ],
  learn: 'Systematisch arbeiten und Verantwortung übernehmen.',
})
