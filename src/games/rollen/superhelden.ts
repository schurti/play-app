import { defineGame } from '../types'

export default defineGame({
  id: 'superhelden',
  title: 'Superhelden-Einsatz',
  emoji: '🦸',
  category: 'rollen',
  minAge: 4,
  minutes: 25,
  items: ['Tuch', 'Kuscheltier'],
  tags: ['gruppe'],
  order: 400,
  steps: [
    'Bindet ein Tuch als Umhang um.',
    'Jedes Kind erfindet einen Superhelden-Namen und eine Kraft.',
    'Ein Notruf geht ein: Der Teddy steckt auf dem Schrank fest, die Stadt aus Bausteinen wird von einem Monster bedroht!',
    'Die Helden lösen den Fall – mit ihren Kräften und mit Zusammenarbeit.',
  ],
  learn: 'Mut, Fantasie und Hilfsbereitschaft.',
})
