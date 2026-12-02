import { defineGame } from '../types'

export default defineGame({
  id: 'gipfeltour',
  title: 'Gipfel-Stürmer',
  emoji: '⛰️',
  category: 'draussen',
  minAge: 4,
  minutes: 120,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 720,
  steps: [
    'Wählt eine kurze Bergwanderung mit einem echten Gipfel oder Aussichtspunkt.',
    'Das Kind ist der Bergführer und trägt seinen eigenen kleinen Rucksack.',
    'Unterwegs gibt es Etappenziele: der grosse Stein, die Bank, die Hütte.',
    'Oben: Gipfel-Foto, Znüni und Eintrag ins eigene Gipfelbuch.',
  ],
  learn: 'Ausdauer, Stolz und Natur in den Bergen erleben.',
})
