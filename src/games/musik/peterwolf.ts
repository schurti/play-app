import { defineGame } from '../types'

export default defineGame({
  id: 'peterwolf',
  title: 'Peter und der Wolf',
  emoji: '🐺',
  category: 'musik',
  minAge: 4,
  minutes: 30,
  items: ['Handy', 'Papier', 'Stifte'],
  tags: ['gruppe', 'leise'],
  order: 280,
  steps: [
    'Hört euch „Peter und der Wolf“ von Sergei Prokofjew an.',
    'Jede Figur hat ihr eigenes Instrument: Vogel = Flöte, Ente = Oboe, Katze = Klarinette, Wolf = Hörner.',
    'Malt die Figuren auf Zettel. Sobald ein Instrument erklingt, hält das Kind die passende Figur hoch.',
    'Schaut danach Bilder oder Videos der Instrumente an.',
  ],
  learn: 'Instrumente am Klang erkennen und aufmerksam zuhören.',
})
