import { defineGame } from '../types'

export default defineGame({
  id: 'kaleidoskop',
  title: 'Kaleidoskop',
  emoji: '🔮',
  category: 'basteln',
  minAge: 5,
  minutes: 30,
  items: ['WC-Rollen', 'Karton', 'Alufolie', 'Klebeband', 'Klarsichthülle'],
  tags: ['allein'],
  order: 410,
  steps: [
    'Schneidet drei gleich lange Streifen Karton, beklebt sie glatt mit Alufolie und klebt sie zu einem Dreieck-Prisma.',
    'Steckt das Prisma in eine Rolle.',
    'Verschliesst ein Ende mit einer Klarsichthülle und legt kleine bunte Papierschnipsel oder Perlen darauf. Deckt sie mit einer zweiten Folie ab.',
    'Schaut hinein und dreht: Unendliche Muster!',
  ],
  learn: 'Spiegelungen und Symmetrie entdecken.',
})
