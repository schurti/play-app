import { defineGame } from '../types'

export default defineGame({
  id: 'regenbild',
  title: 'Regen-Malerei',
  emoji: '🌧️',
  category: 'malen',
  minAge: 3,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['allein'],
  place: 'draussen',
  seasons: ['fruehling', 'herbst'],
  order: 560,
  steps: [
    'Malt mit Filzstiften kräftige Kreise und Striche auf ein Blatt.',
    'Legt das Blatt draussen für kurze Zeit in den Regen.',
    'Die Tropfen lassen die Farben verlaufen.',
    'Holt das Bild herein und lasst es trocknen. Wie hat der Regen gemalt?',
  ],
  learn: 'Wetter als Künstler erleben.',
})
