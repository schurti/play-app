import { defineGame } from '../types'

export default defineGame({
  id: 'zauberstab',
  title: 'Zauberstab',
  emoji: '🪄',
  category: 'basteln',
  minAge: 3,
  minutes: 20,
  items: ['Wolle', 'Klebeband', 'Papier'],
  tags: ['allein'],
  order: 620,
  steps: [
    'Sucht einen geraden Stock oder rollt Papier fest zu einem Stab.',
    'Umwickelt ihn mit Wolle und Klebeband in Lieblingsfarben.',
    'Klebt oben einen Stern aus Papier oder Bänder an.',
    'Erfindet einen Zauberspruch – was kann der Stab?',
  ],
  learn: 'Gestalten und fantasievolles Spielen.',
})
