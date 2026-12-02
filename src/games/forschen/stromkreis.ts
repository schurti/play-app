import { defineGame } from '../types'

export default defineGame({
  id: 'stromkreis',
  title: 'Stromkreis',
  emoji: '💡',
  category: 'forschen',
  minAge: 6,
  minutes: 20,
  items: ['Alufolie', 'Klebeband'],
  tags: ['gruppe'],
  order: 530,
  steps: [
    'Nehmt eine Flachbatterie (4,5 Volt) und ein kleines Lämpchen oder eine LED.',
    'Verbindet die beiden Pole der Batterie mit gefalteten Alufolie-Streifen mit dem Lämpchen.',
    'Das Lämpchen leuchtet! Unterbrecht den Kreis mit verschiedenen Dingen: Holz, Löffel, Papier, Münze.',
    'Welche Dinge leiten den Strom?',
  ],
  learn: 'Stromkreis und Leiter verstehen.',
  adultNote: 'Nur mit Batterien experimentieren, niemals mit Steckdosen.',
})
