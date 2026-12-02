import { defineGame } from '../types'

export default defineGame({
  id: 'zungenturnen',
  title: 'Zungen-Turnen',
  emoji: '👅',
  category: 'sprache',
  minAge: 2,
  minutes: 5,
  items: ['Spiegel'],
  tags: ['allein', 'leise'],
  order: 410,
  steps: [
    'Setzt euch vor einen Spiegel.',
    'Turnt mit der Zunge: nach oben zur Nase, nach unten zum Kinn, links und rechts in die Mundwinkel.',
    'Lippen spitzen wie ein Fisch, breit lächeln, Backen aufblasen, schmatzen, schnalzen wie ein Pferd.',
    'Das Kind macht vor, ihr macht nach.',
  ],
  learn: 'Mundmotorik für eine deutliche Aussprache.',
})
