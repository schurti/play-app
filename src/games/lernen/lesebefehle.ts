import { defineGame } from '../types'

export default defineGame({
  id: 'lesebefehle',
  title: 'Lese-Befehle',
  emoji: '📖',
  category: 'lernen',
  minAge: 5,
  minutes: 10,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'gruppe'],
  order: 790,
  steps: [
    'Schreibt kurze Wörter in grossen Druckbuchstaben auf Zettel: HÜPF, LACH, SITZ, DREH, ROLL, KLATSCH.',
    'Das Kind zieht einen Zettel, liest ihn vor und macht es.',
    'Wer noch nicht lesen kann, bekommt Hilfe mit Bildern daneben.',
    'Später: zwei Wörter auf einem Zettel, zum Beispiel ROT HÜPF.',
  ],
  learn: 'Erstes Lesen mit Bewegung verbinden.',
})
