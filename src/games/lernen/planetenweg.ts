import { defineGame } from '../types'

export default defineGame({
  id: 'planetenweg',
  title: 'Planeten-Spaziergang',
  emoji: '🪐',
  category: 'lernen',
  minAge: 6,
  minutes: 30,
  items: ['Papier', 'Stifte', 'Ball'],
  tags: ['gruppe'],
  place: 'beides',
  order: 850,
  steps: [
    'Ein Ball ist die Sonne. Legt ihn an den Anfang eines langen Gangs oder Wegs.',
    'Geht Schritte: Merkur nach 1 Schritt, Venus nach 2, Erde nach 3, Mars nach 4, Jupiter nach 13, Saturn nach 24.',
    'An jeder Stelle legt ihr einen Zettel mit dem gemalten Planeten.',
    'Staunt, wie weit es zu Saturn ist – und Uranus und Neptun wären noch viel weiter!',
  ],
  learn: 'Ein Gefühl für unser Sonnensystem bekommen.',
  variants:
    'Draussen könnt ihr weitergehen: Uranus nach 48, Neptun nach 75 Schritten.',
})
