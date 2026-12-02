import { defineGame } from '../types'

export default defineGame({
  id: 'schlauchtrompete',
  title: 'Schlauch-Trompete',
  emoji: '🎺',
  category: 'musik',
  minAge: 5,
  minutes: 20,
  items: ['PET-Flasche', 'Klebeband'],
  tags: ['allein'],
  order: 340,
  steps: [
    'Nehmt ein Stück Gartenschlauch, etwa einen Meter lang.',
    'Steckt oben einen Trichter oder den oberen Teil einer PET-Flasche hinein und klebt ihn fest.',
    'Presst die Lippen locker aufeinander und lasst sie beim Blasen vibrieren – wie ein Pferd.',
    'Hält man den Schlauch länger oder kürzer, verändert sich der Ton.',
  ],
  learn: 'Wie Blasinstrumente funktionieren und Lippen-Technik.',
})
