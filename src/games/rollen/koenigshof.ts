import { defineGame } from '../types'

export default defineGame({
  id: 'koenigshof',
  title: 'Königshof',
  emoji: '👑',
  category: 'rollen',
  minAge: 4,
  minutes: 30,
  items: ['Kleider', 'Tuch', 'Papier'],
  tags: ['gruppe'],
  order: 410,
  steps: [
    'Bastelt Kronen und verkleidet euch als Königin, König, Hofnarr und Koch.',
    'Das Kind regiert und erlässt lustige Gesetze: „Heute müssen alle rückwärts gehen!“',
    'Es gibt ein Festmahl, einen Tanz und eine Audienz, bei der die Untertanen Wünsche bringen.',
    'Am Schluss wird jemand zum Ritter geschlagen.',
  ],
  learn: 'Rollen erleben, Regeln erfinden und verhandeln.',
})
