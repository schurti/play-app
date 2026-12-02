import { defineGame } from '../types'

export default defineGame({
  id: 'papiergolf',
  title: 'Papier-Golf',
  emoji: '🏁',
  category: 'papier',
  minAge: 5,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe', 'leise'],
  order: 410,
  steps: [
    'Zeichnet einen Golfplatz mit Start, Hindernissen (Teich, Bäume) und einem Loch.',
    'Stellt den Stift senkrecht auf den Start, legt den Zeigefinger oben drauf und lasst ihn wegschnellen. So entsteht ein Strich.',
    'Vom Ende des Strichs geht es weiter. Wer im Teich landet, muss zurück.',
    'Zählt die Schläge. Wer braucht am wenigsten bis ins Loch?',
  ],
  learn: 'Fingerkraft dosieren und Punkte zählen.',
})
