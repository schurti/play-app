import { defineGame } from '../types'

export default defineGame({
  id: 'lautlok',
  title: 'Laut-Lok',
  emoji: '🚂',
  category: 'sprache',
  minAge: 2,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 500,
  steps: [
    'Wählt oben das Alter. Die Aufgaben passen sich danach von selbst an.',
    'Die Kleinsten hören einen Tierlaut und finden das Tier: Wer macht „Muh“?',
    'Mit 4 Jahren steigt ein, was gleich anfängt wie das Bild auf der Lok, mit 5 Jahren, was mit dem Buchstaben anfängt.',
    'Ab 6 Jahren legt ihr das Wort aus Buchstaben. Mit 🔊 hört ihr die Aufgabe und alle Bilder.',
  ],
  learn: 'Genau hinhören, Anfangslaute erkennen und erste Wörter legen.',
  adultNote:
    'Ein Spiel am Bildschirm: Sprecht die Wörter mit, die Sprachausgabe klingt nicht immer wie bei uns.',
  tool: 'sound',
  realGame: 'anlautkoerbe',
})
