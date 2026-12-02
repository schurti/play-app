import { defineGame } from '../types'

export default defineGame({
  id: 'becherrhythmus',
  title: 'Becher-Rhythmus',
  emoji: '🥤',
  category: 'musik',
  minAge: 5,
  minutes: 15,
  items: ['Becher'],
  tags: ['allein', 'gruppe'],
  order: 400,
  steps: [
    'Jeder hat einen Plastikbecher vor sich auf dem Tisch.',
    'Übt eine einfache Folge: zweimal klatschen, dreimal auf den Becher tippen, hochheben, abstellen.',
    'Wiederholt sie immer schneller. Schaut euch dazu den „Cup Song“ an.',
    'Gebt den Becher im Kreis weiter, ohne aus dem Takt zu kommen.',
  ],
  learn: 'Rhythmus, Koordination und Konzentration.',
  tool: 'rhythm',
})
