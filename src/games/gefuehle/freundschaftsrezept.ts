import { defineGame } from '../types'

export default defineGame({
  id: 'freundschaftsrezept',
  title: 'Rezept für Freundschaft',
  emoji: '🍰',
  category: 'gefuehle',
  minAge: 4,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe', 'leise'],
  order: 300,
  steps: [
    'Fragt: Was braucht eine gute Freundschaft?',
    'Schreibt ein Rezept wie beim Kochen: „Eine Tasse Zuhören, drei Löffel Teilen, eine Prise Lachen, ganz viel Trösten.“',
    'Malt die Zutaten als Bilder dazu.',
    'Hängt das Rezept auf oder schenkt es einem Freund.',
  ],
  learn: 'Über Freundschaft nachdenken und Werte benennen.',
})
