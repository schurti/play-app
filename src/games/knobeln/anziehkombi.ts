import { defineGame } from '../types'

export default defineGame({
  id: 'anziehkombi',
  title: 'Wie viele Outfits?',
  emoji: '👕',
  category: 'knobeln',
  minAge: 5,
  minutes: 15,
  items: ['Kleider'],
  tags: ['allein', 'gruppe'],
  order: 300,
  steps: [
    'Legt zwei T-Shirts und drei Hosen bereit.',
    'Wie viele verschiedene Outfits kann man daraus machen? Erst schätzen!',
    'Probiert alle aus – oder legt sie auf dem Boden zusammen und zählt.',
    'Kommt noch eine Mütze dazu: Wie viele sind es jetzt?',
  ],
  learn: 'Kombinieren und systematisch vorgehen.',
})
