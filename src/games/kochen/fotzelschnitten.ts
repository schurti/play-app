import { defineGame } from '../types'

export default defineGame({
  id: 'fotzelschnitten',
  title: 'Fotzelschnitten',
  emoji: '🍞',
  category: 'kochen',
  minAge: 4,
  minutes: 25,
  items: ['Ei', 'Schüssel', 'Teller'],
  tags: ['gruppe'],
  order: 460,
  steps: [
    'Verquirlt Eier mit Milch und einer Prise Zimt in einem tiefen Teller.',
    'Das Kind taucht altbackene Brotscheiben hinein, bis sie vollgesogen sind.',
    'Ein Erwachsener brät sie in Butter goldbraun.',
    'Mit Zimtzucker bestreuen oder mit Apfelmus essen.',
  ],
  learn: 'Aus altem Brot etwas Feines machen – Resten verwerten.',
  adultNote: 'Die heisse Pfanne bleibt bei den Erwachsenen.',
})
