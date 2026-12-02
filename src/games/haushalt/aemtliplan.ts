import { defineGame } from '../types'

export default defineGame({
  id: 'aemtliplan',
  title: 'Ämtli-Plan',
  emoji: '✅',
  category: 'haushalt',
  minAge: 4,
  minutes: 20,
  items: ['Papier', 'Stifte', 'Klammern'],
  tags: ['gruppe'],
  order: 240,
  steps: [
    'Sammelt zusammen Ämtli, die Kinder übernehmen können: Tisch decken, Pflanzen giessen, Post holen, Schuhe ordnen.',
    'Malt zu jedem Ämtli ein Bild auf eine Karte.',
    'Hängt einen Plan auf mit einer Spalte pro Familienmitglied und verteilt die Karten mit Klammern.',
    'Jede Woche wird getauscht. Was erledigt ist, bekommt einen Haken.',
  ],
  learn: 'Verantwortung in der Familie teilen.',
})
