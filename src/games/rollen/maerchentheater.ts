import { defineGame } from '../types'

export default defineGame({
  id: 'maerchentheater',
  title: 'Märchen nachspielen',
  emoji: '🎭',
  category: 'rollen',
  minAge: 4,
  minutes: 40,
  items: ['Kleider', 'Tuch'],
  tags: ['gruppe'],
  order: 450,
  steps: [
    'Lest ein kurzes Märchen vor: Die drei kleinen Schweinchen, Hänsel und Gretel, Rotkäppchen.',
    'Verteilt die Rollen und sucht Verkleidungen.',
    'Baut mit Tüchern und Möbeln eine Bühne.',
    'Spielt das Märchen vor Publikum – mit eigenem Ende, wenn ihr wollt!',
  ],
  learn: 'Geschichten verinnerlichen und ausdrucksvoll spielen.',
})
