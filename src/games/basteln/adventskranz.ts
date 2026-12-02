import { defineGame } from '../types'

export default defineGame({
  id: 'adventskranz',
  title: 'Adventskranz binden',
  emoji: '🎄',
  category: 'basteln',
  minAge: 4,
  minutes: 40,
  items: ['Schnur'],
  tags: ['gruppe'],
  seasons: ['winter'],
  occasions: ['advent'],
  order: 760,
  steps: [
    'Sammelt Tannenzweige, Zapfen, Beeren und trockene Orangenscheiben.',
    'Bindet die Zweige mit Draht oder Schnur um einen Ring aus Stroh oder Karton.',
    'Steckt vier Kerzen hinein und dekoriert mit Zapfen und Bändern.',
    'Jeden Advents-Sonntag darf das Kind eine Kerze mehr anzünden.',
  ],
  learn: 'Gestalten mit Naturmaterial und Vorfreude auf Weihnachten.',
  adultNote: 'Kerzen nie unbeaufsichtigt brennen lassen.',
})
