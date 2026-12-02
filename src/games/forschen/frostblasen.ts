import { defineGame } from '../types'

export default defineGame({
  id: 'frostblasen',
  title: 'Gefrorene Seifenblasen',
  emoji: '❄️',
  category: 'forschen',
  minAge: 4,
  minutes: 15,
  items: ['Spülmittel', 'Becher', 'Strohhalme'],
  tags: ['gruppe'],
  place: 'draussen',
  seasons: ['winter'],
  order: 740,
  steps: [
    'Wartet auf einen sehr kalten Tag, unter minus fünf Grad.',
    'Mischt Seifenblasenwasser mit etwas Zucker.',
    'Pustet mit einem Strohhalm vorsichtig eine Blase auf eine kalte Fläche, etwa ein Auto oder Schnee.',
    'Schaut zu: Eiskristalle wachsen über die Blase wie ein Muster!',
  ],
  learn: 'Gefrieren beobachten und Kristalle bestaunen.',
})
