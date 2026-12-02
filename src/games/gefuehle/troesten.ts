import { defineGame } from '../types'

export default defineGame({
  id: 'troesten',
  title: 'Trösten üben',
  emoji: '🧸',
  category: 'gefuehle',
  minAge: 3,
  minutes: 10,
  items: ['Kuscheltier', 'Decke'],
  tags: ['gruppe'],
  order: 240,
  steps: [
    'Ein Kuscheltier ist hingefallen und weint (ihr spielt es).',
    'Das Kind überlegt: Was braucht der Teddy jetzt? Pflaster, Decke, Umarmung, Ruhe?',
    'Es tröstet den Teddy auf seine Art.',
    'Sprecht darüber: Was tröstet dich, wenn du traurig bist?',
  ],
  learn: 'Mitgefühl zeigen und fürsorglich handeln.',
})
