import { defineGame } from '../types'

export default defineGame({
  id: 'wartekette',
  title: 'Warte-Kette',
  emoji: '📅',
  category: 'lernen',
  minAge: 3,
  minutes: 15,
  items: ['Papier', 'Leim', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 690,
  steps: [
    'Ein grosser Tag steht bevor: Geburtstag, Ferien oder Besuch.',
    'Schneidet so viele Papierstreifen, wie es noch Tage bis dahin sind, und klebt sie zu einer Kette.',
    'An den letzten Ring malt ihr ein Bild vom grossen Tag.',
    'Jeden Morgen darf das Kind einen Ring abreissen. Wie viele sind es noch?',
  ],
  learn: 'Zeitspannen sichtbar machen und rückwärts zählen.',
})
