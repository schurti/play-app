import { defineGame } from '../types'

export default defineGame({
  id: 'steinmaennchen',
  title: 'Steinmännchen',
  emoji: '🪨',
  category: 'draussen',
  minAge: 4,
  minutes: 20,
  items: [],
  tags: ['allein', 'gruppe'],
  order: 590,
  steps: [
    'Sucht flache und runde Steine am Bach oder auf dem Weg.',
    'Stapelt sie zu einem Turm, der von selbst stehen bleibt.',
    'Wer baut den höchsten? Wer schafft einen Stein auf der Spitze?',
    'Macht ein Foto und baut die Türme danach wieder ab.',
  ],
  learn: 'Gleichgewicht, Geduld und Feinmotorik.',
})
