import { defineGame } from '../types'

export default defineGame({
  id: 'punktmalerei',
  title: 'Wattestäbchen-Punkte',
  emoji: '🖌️',
  category: 'malen',
  minAge: 3,
  minutes: 15,
  items: ['Wattestäbchen', 'Farbe', 'Papier'],
  tags: ['allein', 'leise'],
  order: 360,
  steps: [
    'Zeichnet mit Bleistift einen einfachen Umriss vor: einen Fisch, einen Baum, einen Regenbogen.',
    'Taucht Wattestäbchen in Farbe und tupft Punkt neben Punkt.',
    'Für jede Farbe ein eigenes Wattestäbchen nehmen.',
    'Von weit weg betrachtet: Die Punkte werden zu Flächen!',
  ],
  learn: 'Feinmotorik und Geduld; die Punktmalerei kennenlernen.',
})
