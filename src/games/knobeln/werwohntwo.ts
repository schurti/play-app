import { defineGame } from '../types'

export default defineGame({
  id: 'werwohntwo',
  title: 'Wer wohnt wo?',
  emoji: '🏘️',
  category: 'knobeln',
  minAge: 4,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 560,
  steps: [
    'Wählt oben das Alter. Die Rätsel passen sich danach von selbst an.',
    'Lest oder hört die Hinweise und setzt die Tiere in die Häuser: Tier antippen, dann Haus antippen, oder hinziehen.',
    'Mit 4 Jahren sind es zwei Tiere und ein Hinweis, mit 5 Jahren drei Tiere, auch mit „ganz links“ und „neben“.',
    'Ab 6 Jahren wohnen bis zu vier Tiere in der Strasse. Der Tipp 💡 zeigt blass, wer in einem Haus wohnt.',
  ],
  learn: 'Hinweise kombinieren und logisch schliessen.',
  adultNote:
    'Ein Spiel am Bildschirm: Danach erfindet ihr mit Kuscheltieren eigene Häuser-Rätsel.',
  tool: 'houses',
  realGame: 'haeuserraetsel',
})
