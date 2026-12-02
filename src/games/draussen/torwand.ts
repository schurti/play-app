import { defineGame } from '../types'

export default defineGame({
  id: 'torwand',
  title: 'Torwand-Schiessen',
  emoji: '⚽',
  category: 'draussen',
  minAge: 4,
  minutes: 20,
  items: ['Karton', 'Ball'],
  tags: ['gruppe'],
  order: 700,
  steps: [
    'Schneidet in einen grossen Karton zwei bis drei Löcher als Tore: eines gross, eines klein.',
    'Stellt die Torwand an eine Wand oder einen Zaun.',
    'Schiesst aus fünf Schritten Entfernung. Kleine Löcher geben mehr Punkte.',
    'Wer hat nach fünf Schüssen die meisten Punkte?',
  ],
  learn: 'Zielen und Schusstechnik.',
})
