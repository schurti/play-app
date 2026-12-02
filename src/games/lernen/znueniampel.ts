import { defineGame } from '../types'

export default defineGame({
  id: 'znueniampel',
  title: 'Znüni-Ampel',
  emoji: '🚦',
  category: 'lernen',
  minAge: 4,
  minutes: 15,
  items: ['Papier', 'Stifte', 'Obst'],
  tags: ['gruppe'],
  order: 860,
  steps: [
    'Malt eine Ampel auf drei Blätter: grün, gelb, rot.',
    'Grün heisst: Davon darf man viel essen. Gelb: ab und zu. Rot: nur selten.',
    'Sammelt Lebensmittel oder Verpackungen aus der Küche und legt sie auf die passende Farbe.',
    'Stellt zusammen ein gesundes Znüni aus dem grünen Feld zusammen.',
  ],
  learn: 'Gesunde Ernährung spielerisch einordnen.',
})
