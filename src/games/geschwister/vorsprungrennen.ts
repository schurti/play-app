import { defineGame } from '../types'

export default defineGame({
  id: 'vorsprungrennen',
  title: 'Fair-Rennen mit Vorsprung',
  emoji: '🏃',
  category: 'geschwister',
  minAge: 3,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  place: 'beides',
  order: 270,
  steps: [
    'Wenn Geschwister verschieden alt sind, ist ein Rennen oft unfair.',
    'Gebt dem kleineren Kind einen Vorsprung – die Kinder dürfen selbst verhandeln, wie viel.',
    'Oder das grössere Kind muss hüpfen, rückwärts laufen oder einen Ball tragen.',
    'Ziel: Es soll knapp werden. Hat der Vorsprung gepasst?',
  ],
  learn: 'Fairness verstehen und gemeinsam Regeln aushandeln.',
})
