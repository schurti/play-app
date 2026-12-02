import { defineGame } from '../types'

export default defineGame({
  id: 'kinderjass',
  title: 'Mini-Jass',
  emoji: '🃏',
  category: 'karten',
  minAge: 6,
  minutes: 25,
  items: ['Spielkarten'],
  tags: ['gruppe'],
  order: 210,
  steps: [
    'Nehmt Jasskarten und lernt die vier Farben kennen: Schellen, Rosen, Schilten, Eicheln (oder Herz, Ecke, Schaufel, Kreuz).',
    'Jeder bekommt gleich viele Karten. Eine Farbe ist Trumpf.',
    'Reihum legt jeder eine Karte. Man muss die ausgespielte Farbe angeben, wenn man kann. Die höchste Karte oder der höchste Trumpf gewinnt den Stich.',
    'Wer am Schluss die meisten Stiche hat, gewinnt. Punkte zählen kommt später!',
  ],
  learn:
    'Regeln verstehen, Farben und Werte vergleichen – eine Schweizer Tradition.',
})
