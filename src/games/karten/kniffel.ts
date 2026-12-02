import { defineGame } from '../types'

export default defineGame({
  id: 'kniffel',
  title: 'Würfel-Poker für Kinder',
  emoji: '🎲',
  category: 'karten',
  minAge: 6,
  minutes: 25,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 270,
  steps: [
    'Würfelt mit fünf Würfeln oder fünfmal mit der App. Ihr dürft zweimal nochmals würfeln.',
    'Schreibt das Ergebnis in eine Tabelle mit Feldern: alle Einer, alle Zweier … und Spezialfelder wie Drilling, Strasse, Fünf Gleiche.',
    'Jedes Feld darf nur einmal belegt werden. Manchmal muss man ein Feld streichen.',
    'Wer am Schluss die meisten Punkte hat, gewinnt.',
  ],
  learn: 'Addieren, Wahrscheinlichkeiten und Entscheidungen treffen.',
  tool: 'dice',
})
