import { defineGame } from '../types'

export default defineGame({
  id: 'formenzeichnen',
  title: 'Tiere aus Formen',
  emoji: '🦉',
  category: 'malen',
  minAge: 4,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 460,
  steps: [
    'Zeigt, wie man aus einfachen Formen Tiere zeichnet: Eule = grosser Kreis + zwei kleine Kreise + Dreieck.',
    'Katze = Kreis für den Kopf, Oval für den Körper, Dreiecke als Ohren.',
    'Zeichnet Schritt für Schritt zusammen.',
    'Welches Tier kann das Kind selbst aus Formen erfinden?',
  ],
  learn: 'Zeichnen lernen durch Zerlegen in Formen.',
})
