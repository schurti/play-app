import { defineGame } from '../types'

export default defineGame({
  id: 'vogeldetektive',
  title: 'Vogel-Detektive',
  emoji: '🐦',
  category: 'draussen',
  minAge: 4,
  minutes: 20,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe', 'leise'],
  place: 'beides',
  order: 390,
  steps: [
    'Setzt euch ruhig ans Fenster, auf den Balkon oder in den Park.',
    'Welche Vögel seht ihr? Amsel, Spatz, Meise, Taube, Krähe?',
    'Führt eine Strichliste mit Zeichnungen der Vögel.',
    'Hört genau hin: Welcher Vogel singt? Eine Vogelstimmen-App kann beim Bestimmen helfen.',
  ],
  learn: 'Geduldig beobachten und heimische Vögel kennen.',
})
