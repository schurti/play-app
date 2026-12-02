import { defineGame } from '../types'

export default defineGame({
  id: 'weltwunder',
  title: 'Berühmte Bauwerke',
  emoji: '🗼',
  category: 'bauen',
  minAge: 5,
  minutes: 30,
  items: ['Bausteine', 'Handy'],
  tags: ['allein', 'gruppe'],
  order: 290,
  steps: [
    'Schaut euch Bilder von berühmten Bauwerken an: Eiffelturm, Pyramiden, Chinesische Mauer, Kapellbrücke, Grossmünster.',
    'Das Kind wählt eines und baut es mit Bausteinen nach.',
    'Was ist schwierig? Spitzen, Bögen, Treppen?',
    'Erzählt zusammen etwas über das Bauwerk und wo es steht.',
  ],
  learn: 'Bauwerke der Welt kennenlernen und nachbauen.',
})
