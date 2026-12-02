import { defineGame } from '../types'

export default defineGame({
  id: 'fossilien',
  title: 'Fossilien-Abdrücke',
  emoji: '🦕',
  category: 'forschen',
  minAge: 4,
  minutes: 30,
  items: ['Mehl', 'Salz', 'Wasser', 'Schüssel'],
  tags: ['allein'],
  order: 580,
  steps: [
    'Knetet einen festen Teig aus Mehl, Salz und Wasser.',
    'Drückt Muscheln, Blätter, Schneckenhäuser oder Spielzeug-Dinos hinein und nehmt sie wieder heraus.',
    'Lasst die Abdrücke trocknen.',
    'Erzählt, wie echte Fossilien entstanden sind. Vertauscht sie: Wer errät, was den Abdruck gemacht hat?',
  ],
  learn: 'Fossilien verstehen und Formen genau betrachten.',
})
