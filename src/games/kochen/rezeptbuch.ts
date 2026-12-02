import { defineGame } from '../types'

export default defineGame({
  id: 'rezeptbuch',
  title: 'Familien-Rezeptbuch',
  emoji: '👩‍🍳',
  category: 'kochen',
  minAge: 4,
  minutes: 30,
  items: ['Papier', 'Stifte', 'Handy'],
  tags: ['gruppe'],
  order: 370,
  steps: [
    'Sammelt die Lieblingsrezepte der Familie: von Grosi, Papi, Mami, Gotte.',
    'Das Kind malt zu jedem Rezept die Zutaten und Schritte als Bilder.',
    'Ein Erwachsener schreibt die Mengen dazu.',
    'Kocht jede Woche ein Rezept aus dem Buch und macht ein Foto davon.',
  ],
  learn: 'Familienrezepte bewahren und Abläufe darstellen.',
})
