import { defineGame } from '../types'

export default defineGame({
  id: 'tagnacht',
  title: 'Tag und Nacht',
  emoji: '🌞',
  category: 'bewegung',
  minAge: 5,
  minutes: 15,
  items: [],
  tags: ['gruppe'],
  place: 'beides',
  order: 590,
  steps: [
    'Bildet zwei Gruppen: Tag und Nacht. Sie stehen sich in der Mitte gegenüber, etwa einen Schritt auseinander.',
    'Eine Person ruft „Tag!“ oder „Nacht!“',
    'Die gerufene Gruppe fängt, die andere rennt zu ihrer Wand oder Linie.',
    'Wer gefangen wird, wechselt die Gruppe. Spannend: „Taaa … xi!“',
  ],
  learn: 'Reaktion, Zuhören und Sprinten.',
})
