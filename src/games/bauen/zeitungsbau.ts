import { defineGame } from '../types'

export default defineGame({
  id: 'zeitungsbau',
  title: 'Zeitungs-Bauwerk',
  emoji: '🗞️',
  category: 'bauen',
  minAge: 5,
  minutes: 40,
  items: ['Zeitung', 'Klebeband'],
  tags: ['gruppe'],
  order: 340,
  steps: [
    'Rollt viele Zeitungsblätter eng zu Stangen und klebt sie zu.',
    'Verbindet die Stangen an den Enden mit Klebeband zu Dreiecken.',
    'Baut daraus ein Tipi, eine Kuppel oder ein Zelt, das so gross ist, dass ihr hineinsitzen könnt.',
    'Deckt es mit einem Tuch ab.',
  ],
  learn: 'Gross bauen, Dreiecke als stabile Form erleben.',
})
