import { defineGame } from '../types'

export default defineGame({
  id: 'zwillingstag',
  title: 'Zwillings-Tag',
  emoji: '🧢',
  category: 'geschwister',
  minAge: 3,
  minutes: 15,
  items: ['Kleider'],
  tags: ['gruppe'],
  order: 260,
  steps: [
    'Die Geschwister ziehen sich gleich an: gleiche Farben, gleiche Frisur, gleiche Mützen.',
    'Probiert, euch gleich zu bewegen und gleichzeitig zu sprechen.',
    'Macht ein Zwillings-Foto.',
    'Wer bemerkt den Zwillings-Look zuerst?',
  ],
  learn: 'Zusammengehörigkeit zeigen und Spass haben.',
})
