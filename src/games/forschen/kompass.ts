import { defineGame } from '../types'

export default defineGame({
  id: 'kompass',
  title: 'Kompass bauen',
  emoji: '🧭',
  category: 'forschen',
  minAge: 6,
  minutes: 20,
  items: ['Magnet', 'Schüssel', 'Wasser'],
  tags: ['allein'],
  order: 400,
  steps: [
    'Streicht mit einem Magneten etwa 30-mal in dieselbe Richtung über eine Nähnadel.',
    'Legt ein Blatt oder einen Korken auf Wasser in einer Schüssel.',
    'Legt die Nadel vorsichtig darauf.',
    'Die Nadel dreht sich und zeigt nach Norden! Vergleicht mit einer Kompass-App.',
  ],
  learn: 'Magnetismus und Himmelsrichtungen verstehen.',
  adultNote: 'Die Nadel nach dem Experiment wieder sicher versorgen.',
})
