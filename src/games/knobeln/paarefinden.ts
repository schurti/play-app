import { defineGame } from '../types'

export default defineGame({
  id: 'paarefinden',
  title: 'Paare finden',
  emoji: '🃏',
  category: 'knobeln',
  minAge: 2,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 450,
  steps: [
    'Wählt oben das Alter. Je älter, desto mehr Karten und desto ähnlicher die Bilder.',
    'Deckt immer zwei Karten auf. Sind sie gleich, bleiben sie offen.',
    'Ab 6 Jahren gehören auch verschiedene Karten zusammen: Zahl und Menge oder Biene und Honig.',
    'Mit dem Tipp 💡 sind alle Karten kurz zu sehen.',
  ],
  learn: 'Merken, genau hinschauen und Zusammenhänge erkennen.',
  variants:
    'Zu zweit: Abwechselnd zwei Karten aufdecken, wer ein Paar findet, darf nochmal.',
  adultNote:
    'Ein Spiel am Bildschirm: Nach drei Spielfeldern ist die Runde fertig, danach lieber mit echten Karten weiterspielen.',
  tool: 'pairs',
  realGame: 'paarekarten',
})
