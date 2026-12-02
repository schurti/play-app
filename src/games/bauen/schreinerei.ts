import { defineGame } from '../types'

export default defineGame({
  id: 'schreinerei',
  title: 'Kleine Schreinerei',
  emoji: '🔨',
  category: 'bauen',
  minAge: 4,
  minutes: 30,
  items: ['Karton'],
  tags: ['allein'],
  order: 220,
  steps: [
    'Nehmt ein dickes Stück Styropor, Karton oder weiches Holz und Nägel mit grossem Kopf.',
    'Zeigt, wie man den Hammer am Ende hält und den Nagel mit Klebeband oder einer Wäscheklammer fixiert, damit die Finger sicher sind.',
    'Das Kind hämmert Nägel ein und spannt danach Wolle zwischen die Nägel.',
    'Zum Schluss: Zieht die Nägel mit der Zange wieder heraus.',
  ],
  learn: 'Werkzeug sicher benutzen, Kraft und Präzision.',
  adultNote: 'Mit Schutzbrille arbeiten und immer dabeibleiben.',
})
