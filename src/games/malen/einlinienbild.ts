import { defineGame } from '../types'

export default defineGame({
  id: 'einlinienbild',
  title: 'Ohne Absetzen',
  emoji: '🖊️',
  category: 'malen',
  minAge: 5,
  minutes: 10,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'gruppe'],
  order: 380,
  steps: [
    'Zeichnet ein Bild mit einer einzigen Linie: Der Stift darf das Papier nicht verlassen.',
    'Fangt mit einer Schlange, einer Wolke oder einer Katze an.',
    'Wird es lustig krumm? Umso besser!',
    'Spielt dann zu zweit: Wer errät, was es werden soll?',
  ],
  learn: 'Linien planen und mutig zeichnen.',
  tool: 'draw',
})
