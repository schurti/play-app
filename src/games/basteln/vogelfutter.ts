import { defineGame } from '../types'

export default defineGame({
  id: 'vogelfutter',
  title: 'Vogelfutter-Zapfen',
  emoji: '🐦',
  category: 'basteln',
  minAge: 3,
  minutes: 20,
  items: ['Schnur', 'Schüssel'],
  tags: ['allein'],
  seasons: ['winter'],
  order: 390,
  steps: [
    'Sammelt grosse Tannenzapfen und bindet oben eine Schnur fest.',
    'Rührt weiches Kokosfett oder Rindertalg mit Sonnenblumenkernen und Haferflocken an.',
    'Das Kind drückt die Masse mit einem Löffel in die Zwischenräume des Zapfens.',
    'Kühl stellen und dann in einen Baum oder auf den Balkon hängen. Wer kommt zu Besuch?',
  ],
  learn: 'Tiere im Winter unterstützen und beobachten.',
})
