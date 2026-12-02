import { defineGame } from '../types'

export default defineGame({
  id: 'klangspiel',
  title: 'Löffel-Klangspiel',
  emoji: '🥄',
  category: 'musik',
  minAge: 4,
  minutes: 25,
  items: ['Löffel', 'Schnur', 'Kleiderbügel'],
  tags: ['allein'],
  order: 470,
  steps: [
    'Bindet alte Löffel, Gabeln, Schlüssel oder Deckel an verschieden lange Schnüre.',
    'Hängt sie nebeneinander an einen Kleiderbügel.',
    'Stosst sie an oder lasst den Wind spielen: Wie klingt jedes Ding?',
    'Hängt das Klangspiel auf den Balkon oder ans Fenster.',
  ],
  learn: 'Klänge verschiedener Materialien entdecken.',
})
