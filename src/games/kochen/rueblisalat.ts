import { defineGame } from '../types'

export default defineGame({
  id: 'rueblisalat',
  title: 'Rüebli raffeln',
  emoji: '🥕',
  category: 'kochen',
  minAge: 4,
  minutes: 15,
  items: ['Schüssel', 'Zitrone', 'Öl', 'Salz'],
  tags: ['allein'],
  order: 220,
  steps: [
    'Wascht und schält ein paar Rüebli.',
    'Das Kind raffelt sie auf einer Bircherraffel – langsam und mit den Fingern weg von der Klinge.',
    'Mischt eine Sauce aus Zitronensaft, Öl und einer Prise Salz.',
    'Ein paar Rosinen oder ein geraffelter Apfel dazu – fertig!',
  ],
  learn: 'Mit Küchenwerkzeugen sicher umgehen.',
  adultNote: 'Das letzte Stück Rüebli nicht mehr raffeln.',
})
