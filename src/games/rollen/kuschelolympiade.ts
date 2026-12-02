import { defineGame } from '../types'

export default defineGame({
  id: 'kuschelolympiade',
  title: 'Kuscheltier-Olympiade',
  emoji: '🏅',
  category: 'rollen',
  minAge: 4,
  minutes: 25,
  items: ['Kuscheltier', 'Klebeband', 'Papier'],
  tags: ['gruppe'],
  order: 480,
  steps: [
    'Jedes Kind wählt ein Kuscheltier als Sportler.',
    'Disziplinen: Weitwurf, Rutschen auf dem Parkett, Hochsprung (über ein Seil werfen), Zielwurf in einen Korb.',
    'Ein Kind ist der Sportreporter und kommentiert laut.',
    'Siegerehrung mit selbst gemalten Medaillen.',
  ],
  learn: 'Kommentieren, Vergleichen und fair feiern.',
})
