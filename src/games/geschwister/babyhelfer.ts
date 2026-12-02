import { defineGame } from '../types'

export default defineGame({
  id: 'babyhelfer',
  title: 'Baby-Helfer',
  emoji: '👶',
  category: 'geschwister',
  minAge: 3,
  minutes: 15,
  items: ['Kuscheltier', 'Handtuch'],
  tags: ['gruppe'],
  order: 190,
  steps: [
    'Das ältere Kind darf beim Baby helfen: die Windel bringen, die Rassel schütteln, ein Lied singen.',
    'Zeigt ihm, wie man das Baby zum Lachen bringt: Guggus, Grimassen, Fingerspiele.',
    'Zum Üben wickelt es zuerst sein Kuscheltier.',
    'Lobt es ausdrücklich: „Du bist ein toller grosser Bruder!“',
  ],
  learn: 'Verbundenheit, Fürsorge und Stolz in der neuen Rolle.',
})
