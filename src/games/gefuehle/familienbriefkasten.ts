import { defineGame } from '../types'

export default defineGame({
  id: 'familienbriefkasten',
  title: 'Familien-Briefkasten',
  emoji: '📮',
  category: 'gefuehle',
  minAge: 4,
  minutes: 15,
  items: ['Karton', 'Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 380,
  steps: [
    'Bastelt aus einer Schachtel einen Briefkasten mit Schlitz und stellt ihn in den Flur.',
    'Jeder darf jederzeit Briefe, Zeichnungen oder Nachrichten für jemanden aus der Familie einwerfen.',
    'Einmal am Tag leert das Kind als Pöstler den Kasten und verteilt die Post.',
    'Antworten nicht vergessen!',
  ],
  learn: 'Gefühle und Gedanken auch ohne Worte mitteilen.',
})
