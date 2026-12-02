import { defineGame } from '../types'

export default defineGame({
  id: 'kartenwurf',
  title: 'Karten-Weitwurf',
  emoji: '🎩',
  category: 'karten',
  minAge: 5,
  minutes: 10,
  items: ['Spielkarten', 'Becher'],
  tags: ['gruppe'],
  order: 250,
  steps: [
    'Stellt einen Hut, eine Schüssel oder einen grossen Becher zwei Schritte entfernt auf.',
    'Jeder bekommt 10 Karten und wirft sie einzeln hinein.',
    'Tipp: Die Karte waagrecht zwischen Zeige- und Mittelfinger halten und aus dem Handgelenk drehen.',
    'Wer trifft am meisten? Rückt danach weiter weg.',
  ],
  learn: 'Geschicklichkeit und Wurftechnik.',
})
