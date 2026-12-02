import { defineGame } from '../types'

export default defineGame({
  id: 'herzenskreis',
  title: 'Mein Herzens-Kreis',
  emoji: '💛',
  category: 'gefuehle',
  minAge: 4,
  minutes: 20,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 330,
  steps: [
    'Malt das Kind in die Mitte eines Blatts. Zieht drei Kreise darum.',
    'Im innersten Kreis stehen die Menschen, die am nächsten sind. Weiter aussen Freunde, Nachbarn, die Lehrerin.',
    'Das Kind malt oder schreibt die Namen hinein.',
    'Redet darüber: Zu wem kannst du gehen, wenn du Hilfe brauchst?',
  ],
  learn: 'Beziehungen sichtbar machen und Geborgenheit spüren.',
})
