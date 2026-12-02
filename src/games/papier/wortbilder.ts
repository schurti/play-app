import { defineGame } from '../types'

export default defineGame({
  id: 'wortbilder',
  title: 'Wörter, die aussehen, wie sie heissen',
  emoji: '🐍',
  category: 'papier',
  minAge: 6,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 400,
  steps: [
    'Schreibt das Wort SCHLANGE als Wellenlinie, das Wort REGEN mit Buchstaben, die herabtropfen.',
    'Das Kind wählt Wörter und schreibt sie so, wie sie aussehen: HÜPFEN, GROSS, klein, BALLON.',
    'Malt Farben und kleine Details dazu.',
    'Hängt die Wort-Bilder auf.',
  ],
  learn: 'Schrift gestalten und Wortbedeutung zeigen.',
})
