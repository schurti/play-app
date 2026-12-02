import { defineGame } from '../types'

export default defineGame({
  id: 'asttipi',
  title: 'Ast-Tipi bauen',
  emoji: '🛖',
  category: 'draussen',
  minAge: 4,
  minutes: 40,
  items: ['Schnur'],
  tags: ['gruppe'],
  seasons: ['herbst', 'sommer'],
  order: 450,
  steps: [
    'Sucht im Wald drei lange, stabile Äste und bindet sie oben mit Schnur zusammen.',
    'Stellt sie wie ein Zelt auf.',
    'Lehnt viele weitere Äste rundherum an, lasst einen Eingang frei.',
    'Deckt das Tipi mit Laub und Farn ab. Macht euch darin gemütlich!',
  ],
  learn: 'Zusammenarbeiten, Planen und Bauen mit Naturmaterial.',
})
