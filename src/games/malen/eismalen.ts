import { defineGame } from '../types'

export default defineGame({
  id: 'eismalen',
  title: 'Malen mit Farb-Eis',
  emoji: '🧊',
  category: 'malen',
  minAge: 2,
  minutes: 15,
  items: ['Wasser', 'Farbe', 'Papier'],
  tags: ['allein'],
  order: 320,
  steps: [
    'Mischt am Vortag Wasser mit Farbe und giesst es in eine Eiswürfelform. Steckt in jedes Fach ein Wattestäbchen oder Holzstäbchen.',
    'Am nächsten Tag drückt ihr die Farb-Eiswürfel heraus.',
    'Das Kind malt mit dem schmelzenden Eis auf dickes Papier.',
    'Wie fühlt sich das Eis an? Wie verändert sich die Farbe?',
  ],
  learn: 'Farben und Schmelzen mit allen Sinnen erleben.',
  adultNote:
    'Lebensmittelfarbe verwenden, wenn kleine Kinder das Eis in den Mund nehmen könnten.',
})
