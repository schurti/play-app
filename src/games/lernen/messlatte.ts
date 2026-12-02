import { defineGame } from '../types'

export default defineGame({
  id: 'messlatte',
  title: 'Wie gross bin ich?',
  emoji: '📏',
  category: 'lernen',
  minAge: 3,
  minutes: 10,
  items: ['Papier', 'Klebeband', 'Stifte'],
  tags: ['gruppe'],
  order: 960,
  steps: [
    'Klebt einen langen Papierstreifen an einen Türrahmen.',
    'Jedes Familienmitglied stellt sich ohne Schuhe davor. Markiert die Grösse mit Namen und Datum.',
    'Haltet Kuscheltiere und Spielsachen daneben: Was ist halb so gross wie du?',
    'In ein paar Monaten nochmals messen. Bist du gewachsen?',
  ],
  learn: 'Grössen vergleichen und Wachstum beobachten.',
})
