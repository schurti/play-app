import { defineGame } from '../types'

export default defineGame({
  id: 'wasserrakete',
  title: 'Wasser-Rakete',
  emoji: '🚀',
  category: 'wasser',
  minAge: 6,
  minutes: 30,
  items: ['PET-Flasche', 'Wasser'],
  tags: ['gruppe'],
  place: 'draussen',
  seasons: ['sommer'],
  order: 350,
  steps: [
    'Füllt eine PET-Flasche zu einem Drittel mit Wasser.',
    'Verschliesst sie mit einem Korken mit Ventil oder einem speziellen Raketen-Startset.',
    'Pumpt mit einer Velopumpe Luft hinein, bis die Rakete abhebt.',
    'Wie hoch fliegt sie? Mit mehr oder weniger Wasser?',
  ],
  learn: 'Druck und Rückstoss erleben.',
  adultNote: 'Abstand halten und nie über den Raketen-Start beugen.',
})
