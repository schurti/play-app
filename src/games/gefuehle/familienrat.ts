import { defineGame } from '../types'

export default defineGame({
  id: 'familienrat',
  title: 'Familienrat',
  emoji: '🪑',
  category: 'gefuehle',
  minAge: 5,
  minutes: 20,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 270,
  steps: [
    'Trefft euch einmal pro Woche alle zusammen am Tisch.',
    'Jeder darf ein Thema bringen: ein Problem, einen Wunsch, eine Idee für den Sonntag.',
    'Wer redet, hält einen Gegenstand. Die anderen hören zu.',
    'Gemeinsam sucht ihr Lösungen und stimmt ab. Schreibt die Beschlüsse auf.',
  ],
  learn: 'Mitbestimmen, Zuhören und fair entscheiden.',
})
