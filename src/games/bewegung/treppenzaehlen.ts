import { defineGame } from '../types'

export default defineGame({
  id: 'treppenzaehlen',
  title: 'Treppen-Zählen',
  emoji: '🪜',
  category: 'bewegung',
  minAge: 1,
  maxAge: 4,
  minutes: 5,
  items: [],
  tags: ['allein'],
  order: 710,
  steps: [
    'Geht mit dem Kind die Treppe hinauf und zählt laut jede Stufe.',
    'Auf dem Weg nach unten: rückwärts zählen.',
    'Mal auf zwei Beinen, mal auf allen Vieren, mal seitwärts.',
    'Wie viele Stufen hat eure Treppe?',
  ],
  learn: 'Treppensteigen üben und erstes Zählen.',
  adultNote: 'Bei kleinen Kindern immer eine Hand in der Nähe haben.',
})
