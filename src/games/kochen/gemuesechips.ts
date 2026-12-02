import { defineGame } from '../types'

export default defineGame({
  id: 'gemuesechips',
  title: 'Gemüse-Chips',
  emoji: '🍟',
  category: 'kochen',
  minAge: 4,
  minutes: 40,
  items: ['Kartoffel', 'Öl', 'Salz', 'Backpapier'],
  tags: ['gruppe'],
  order: 390,
  steps: [
    'Schneidet Kartoffeln, Randen und Süsskartoffeln in hauchdünne Scheiben (Gemüsehobel für Erwachsene).',
    'Das Kind legt sie nebeneinander auf ein Blech mit Backpapier.',
    'Mit Öl bepinseln und leicht salzen.',
    'Im Ofen knusprig backen. Welche Farbe schmeckt am besten?',
  ],
  learn: 'Gemüse auf neue Art entdecken.',
  adultNote: 'Gemüsehobel und Backofen bedient ein Erwachsener.',
})
