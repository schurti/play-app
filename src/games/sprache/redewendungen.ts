import { defineGame } from '../types'

export default defineGame({
  id: 'redewendungen',
  title: 'Es regnet Bindfäden',
  emoji: '🧵',
  category: 'sprache',
  minAge: 6,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'gruppe'],
  order: 280,
  steps: [
    'Sucht Redewendungen: „Es regnet Bindfäden“, „Tomaten auf den Augen haben“, „Jemandem einen Bären aufbinden“.',
    'Das Kind malt, wie es aussehen würde, wenn man es wörtlich nimmt.',
    'Lacht über die Bilder und erklärt dann, was die Redewendung wirklich bedeutet.',
    'Wer hört heute eine Redewendung im Alltag?',
  ],
  learn: 'Bildhafte Sprache verstehen.',
})
