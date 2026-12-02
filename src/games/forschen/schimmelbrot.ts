import { defineGame } from '../types'

export default defineGame({
  id: 'schimmelbrot',
  title: 'Schimmel-Detektiv',
  emoji: '🍞',
  category: 'forschen',
  minAge: 4,
  minutes: 10,
  items: ['Klarsichthülle', 'Stifte'],
  tags: ['gruppe'],
  order: 500,
  steps: [
    'Nehmt zwei Stücke Brot. Das eine fassen alle mit ungewaschenen Händen an, das andere nur mit frisch gewaschenen.',
    'Steckt beide Stücke in je eine verschlossene Plastiktüte und beschriftet sie.',
    'Beobachtet eine Woche lang, ohne die Tüten zu öffnen.',
    'Auf welchem Brot wächst mehr Schimmel?',
  ],
  learn: 'Unsichtbare Keime und Hygiene verstehen.',
  adultNote: 'Tüten danach geschlossen im Abfall entsorgen.',
})
