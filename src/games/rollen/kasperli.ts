import { defineGame } from '../types'

export default defineGame({
  id: 'kasperli',
  title: 'Kasperli-Theater',
  emoji: '🤡',
  category: 'rollen',
  minAge: 4,
  minutes: 30,
  items: ['Socken', 'Karton', 'Tuch'],
  tags: ['gruppe'],
  order: 460,
  steps: [
    'Baut eine Bühne aus einem Karton oder spannt ein Tuch über zwei Stühle.',
    'Holt Handpuppen oder Socken-Figuren: Kasperli, Grossmutter, Räuber, Krokodil.',
    'Erfindet eine kurze Geschichte: Der Räuber klaut die Kaffeemühle!',
    'Die Zuschauer dürfen rufen und warnen: „Pass auf, Kasperli!“',
  ],
  learn:
    'Stimmen verstellen, Geschichten erfinden und mit dem Publikum spielen.',
})
