import { defineGame } from '../types'

export default defineGame({
  id: 'regellabyrinth',
  title: 'Regel-Labyrinth',
  emoji: '🟥',
  category: 'knobeln',
  minAge: 6,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 440,
  steps: [
    'Zeichnet ein Gitter mit 6 mal 6 Feldern und malt die Felder zufällig rot, blau und gelb aus.',
    'Regel: Man darf nur von Rot zu Blau, von Blau zu Gelb und von Gelb zu Rot gehen – waagrecht oder senkrecht.',
    'Findet das Kind einen Weg von der linken oberen Ecke bis zur rechten unteren?',
    'Dann erfindet es eine neue Regel.',
  ],
  learn: 'Regeln befolgen und Wege planen.',
})
