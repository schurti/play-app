import { defineGame } from '../types'

export default defineGame({
  id: 'panieren',
  title: 'Panier-Strasse',
  emoji: '🍗',
  category: 'kochen',
  minAge: 4,
  minutes: 30,
  items: ['Mehl', 'Ei', 'Teller'],
  tags: ['gruppe'],
  order: 510,
  steps: [
    'Stellt drei Teller in einer Reihe auf: Mehl, verquirltes Ei, Paniermehl.',
    'Das Kind wendet Fischstücke, Pouletstreifen oder Zucchini-Scheiben nacheinander in jedem Teller.',
    'Eine Hand bleibt trocken, die andere ist die nasse Hand – ein Profi-Trick!',
    'Ein Erwachsener brät oder bäckt alles im Ofen.',
  ],
  learn: 'Reihenfolgen einhalten und selbst Essen zubereiten.',
  adultNote: 'Nach rohem Fleisch oder Ei immer Hände waschen.',
})
