import { defineGame } from '../types'

export default defineGame({
  id: 'farbewaerme',
  title: 'Welche Farbe wird heiss?',
  emoji: '☀️',
  category: 'forschen',
  minAge: 5,
  minutes: 30,
  items: ['Papier', 'Gläser', 'Wasser'],
  tags: ['allein'],
  place: 'beides',
  seasons: ['sommer'],
  order: 720,
  steps: [
    'Wickelt zwei gleiche Gläser mit Wasser ein: eines in schwarzes, eines in weisses Papier.',
    'Stellt beide in die Sonne.',
    'Wartet eine halbe Stunde und fühlt mit dem Finger oder einem Thermometer.',
    'Welches Wasser ist wärmer? Was zieht ihr also an heissen Tagen an?',
  ],
  learn: 'Farben und Wärme verstehen.',
})
