import { defineGame } from '../types'

export default defineGame({
  id: 'quartett',
  title: 'Familien-Quartett basteln',
  emoji: '🐿️',
  category: 'karten',
  minAge: 5,
  minutes: 40,
  items: ['Karton', 'Stifte'],
  tags: ['gruppe'],
  order: 260,
  steps: [
    'Schneidet 16 oder 24 gleich grosse Karten aus Karton.',
    'Wählt Gruppen von je vier: vier Tiere aus dem Wald, vier Fahrzeuge, vier Familienmitglieder.',
    'Malt jede Karte und schreibt in die Ecke 1A, 1B, 1C, 1D, 2A …',
    'Spielt: Fragt die anderen nach Karten, die euch fehlen. Wer ein Quartett hat, legt es ab.',
  ],
  learn: 'Kategorien bilden, Fragen stellen und sich merken, wer was hat.',
})
