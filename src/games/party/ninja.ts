import { defineGame } from '../types'

export default defineGame({
  id: 'ninja',
  title: 'Ninja-Spiel',
  emoji: '🥷',
  category: 'party',
  minAge: 6,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 340,
  steps: [
    'Alle stehen im Kreis in einer Ninja-Pose.',
    'Reihum darf jeder eine einzige schnelle Bewegung machen, um die Hand eines anderen zu treffen.',
    'Der Angegriffene darf mit einer einzigen Bewegung ausweichen.',
    'Wer an der Hand getroffen wird, versteckt sie hinter dem Rücken. Ohne Hände ist man draussen.',
  ],
  learn: 'Reaktion, Körperkontrolle und Fairness.',
})
