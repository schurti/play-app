import { defineGame } from '../types'

export default defineGame({
  id: 'wasserleitung',
  title: 'Wasser-Leitung',
  emoji: '🚰',
  category: 'knobeln',
  minAge: 3,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 530,
  steps: [
    'Wählt oben das Alter. Die Rätsel passen sich danach von selbst an.',
    'Tippt ein Rohr an, dann dreht es sich. Das Wasser fliesst so weit, wie die Rohre zusammenpassen.',
    'Die Kleinsten drehen 2 oder 3 gerade Rohre, später kommen Kurven und grössere Felder dazu.',
    'Ab 5 Jahren liegen auch Rohre da, die man gar nicht braucht. Der Tipp 💡 zeigt den Weg.',
  ],
  learn: 'Vorausdenken, Formen drehen und Zusammenhänge sehen.',
  adultNote:
    'Ein Spiel am Bildschirm: Danach baut ihr eine echte Kugelbahn aus WC-Rollen.',
  tool: 'pipes',
  realGame: 'kugelbahn',
})
