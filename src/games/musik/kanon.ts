import { defineGame } from '../types'

export default defineGame({
  id: 'kanon',
  title: 'Kanon singen',
  emoji: '🔔',
  category: 'musik',
  minAge: 6,
  minutes: 15,
  items: [],
  tags: ['gruppe'],
  order: 300,
  steps: [
    'Lernt zuerst ein einfaches Lied gemeinsam: „Bruder Jakob“ oder „Froh zu sein bedarf es wenig“.',
    'Teilt euch in zwei Gruppen. Die zweite Gruppe beginnt, wenn die erste bei der zweiten Zeile ist.',
    'Haltet euch die Ohren nicht zu – hört, wie die Stimmen zusammenpassen!',
    'Wer schafft es mit drei Gruppen?',
  ],
  learn: 'Mehrstimmigkeit erleben und die eigene Stimme halten.',
})
