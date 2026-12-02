import { defineGame } from '../types'

export default defineGame({
  id: 'seilspringen',
  title: 'Seilspringen lernen',
  emoji: '🏃',
  category: 'bewegung',
  minAge: 5,
  minutes: 15,
  items: ['Schnur'],
  tags: ['allein', 'gruppe'],
  place: 'beides',
  order: 520,
  steps: [
    'Zuerst ohne Seil: Auf beiden Füssen im Takt hüpfen und dabei die Arme kreisen.',
    'Dann das Seil hinter den Körper legen, nach vorne schwingen, stoppen und darüber steigen.',
    'Langsam schneller werden: schwingen, hüpfen, schwingen, hüpfen.',
    'Wie viele Sprünge schaffst du hintereinander? Schreibt euren Rekord auf.',
  ],
  learn: 'Rhythmus, Ausdauer und Koordination von Armen und Beinen.',
  variants:
    'Zu zweit: Zwei Erwachsene drehen ein langes Seil, das Kind springt hinein.',
})
