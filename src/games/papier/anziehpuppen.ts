import { defineGame } from '../types'

export default defineGame({
  id: 'anziehpuppen',
  title: 'Papier-Anziehpuppen',
  emoji: '👗',
  category: 'papier',
  minAge: 4,
  minutes: 30,
  items: ['Papier', 'Karton', 'Stifte', 'Leim'],
  tags: ['allein', 'leise'],
  order: 470,
  steps: [
    'Zeichnet eine einfache Figur auf Karton und schneidet sie aus.',
    'Auf Papier zeichnet ihr Kleider, die über die Figur passen – mit kleinen Laschen an den Schultern.',
    'Das Kind malt die Kleider aus: Regenjacke, Badekleid, Pyjama, Ritterrüstung.',
    'Zieht die Puppe für jedes Wetter passend an.',
  ],
  learn: 'Ausschneiden, Gestalten und Rollenspiel.',
})
