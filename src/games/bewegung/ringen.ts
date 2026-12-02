import { defineGame } from '../types'

export default defineGame({
  id: 'ringen',
  title: 'Raufen mit Regeln',
  emoji: '💪',
  category: 'bewegung',
  minAge: 4,
  minutes: 10,
  items: ['Kissen', 'Decke'],
  tags: ['gruppe'],
  order: 500,
  steps: [
    'Legt Kissen und Decken als weiche Matte aus.',
    'Abmachen: Kein Hauen, kein Kratzen, nicht am Kopf ziehen. Wer „Stopp“ sagt, wird sofort losgelassen.',
    'Kniend ringen: Wer schafft es, den anderen auf den Rücken zu drehen?',
    'Erwachsene dosieren ihre Kraft und lassen das Kind manchmal gewinnen.',
  ],
  learn: 'Kraft spüren, Regeln einhalten und auf andere achten.',
  adultNote:
    'Spielt nur auf weichem Untergrund und mit genug Abstand zu Möbeln.',
})
