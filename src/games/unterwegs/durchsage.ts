import { defineGame } from '../types'

export default defineGame({
  id: 'durchsage',
  title: 'Zug-Durchsage',
  emoji: '📢',
  category: 'unterwegs',
  minAge: 4,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 360,
  steps: [
    'Das Kind ist der Kondukteur oder die Pilotin.',
    'Es macht Durchsagen wie im echten Zug: „Nächster Halt: Küche. Bitte in Fahrtrichtung rechts aussteigen.“',
    'Es kündigt Verspätungen, Snacks und Sehenswürdigkeiten an.',
    'Ihr seid die Fahrgäste und stellt Fragen.',
  ],
  learn: 'Deutlich sprechen und Abläufe aus dem Verkehr kennen.',
})
