import { defineGame } from '../types'

export default defineGame({
  id: 'hundeschule',
  title: 'Hundeschule',
  emoji: '🐕',
  category: 'rollen',
  minAge: 3,
  minutes: 15,
  items: ['Kuscheltier'],
  tags: ['gruppe'],
  order: 540,
  steps: [
    'Ein Kind ist der Hund, das andere die Hundetrainerin – oder ein Erwachsener spielt mit.',
    'Übt Kommandos: Sitz! Platz! Pfote! Bei Fuss!',
    'Für gute Arbeit gibt es Lob und Streicheleinheiten.',
    'Zum Schluss gibt es eine Prüfung mit Hindernissen und Diplom.',
  ],
  learn: 'Anweisungen geben und befolgen, Rollen tauschen.',
})
