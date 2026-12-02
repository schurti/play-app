import { defineGame } from '../types'

export default defineGame({
  id: 'groesstezahl',
  title: 'Grösste Zahl gewinnt',
  emoji: '🎲',
  category: 'papier',
  minAge: 6,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 520,
  steps: [
    'Jeder zeichnet drei leere Kästchen nebeneinander: Hunderter, Zehner, Einer.',
    'Würfelt mit der App. Jeder schreibt die Zahl sofort in eines seiner Kästchen – danach darf man nicht mehr tauschen.',
    'Nach drei Würfen liest jeder seine Zahl vor.',
    'Wer hat die grösste Zahl? Lohnt es sich, eine 2 vorne hinzuschreiben?',
  ],
  learn: 'Stellenwerte verstehen und Zahlen vergleichen.',
  tool: 'dice',
})
