import { defineGame } from '../types'

export default defineGame({
  id: 'skelett',
  title: 'Wattestäbchen-Skelett',
  emoji: '🦴',
  category: 'lernen',
  minAge: 4,
  minutes: 30,
  items: ['Wattestäbchen', 'Papier', 'Leim'],
  tags: ['allein', 'leise'],
  order: 990,
  steps: [
    'Ertastet zusammen eure Knochen: Rippen, Knie, Ellbogen, Wirbelsäule, Schädel. Wo sind sie hart, wo weich?',
    'Klebt auf schwarzes Papier Wattestäbchen als Knochen: lange für Arme und Beine, kurze für Finger und Rippen.',
    'Ein ausgeschnittener Kreis aus weissem Papier wird der Schädel.',
    'Vergleicht mit einem Bild aus einem Buch: Wie viele Knochen hat der Mensch eigentlich?',
  ],
  learn: 'Den eigenen Körper von innen kennenlernen.',
})
