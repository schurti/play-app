import { defineGame } from '../types'

export default defineGame({
  id: 'jetpack',
  title: 'Raketen-Rucksack',
  emoji: '🚀',
  category: 'basteln',
  minAge: 4,
  minutes: 40,
  items: ['PET-Flasche', 'Klebeband', 'Papier', 'Schnur'],
  tags: ['allein'],
  order: 540,
  steps: [
    'Klebt zwei leere PET-Flaschen nebeneinander auf einen Karton.',
    'Beklebt oder bemalt sie silbern oder bunt.',
    'Aus rotem und gelbem Papier schneidet ihr Flammen und klebt sie unten an die Öffnungen.',
    'Befestigt Schnüre als Träger. 3, 2, 1 – Start!',
  ],
  learn: 'Basteln und anschliessend fantasievolles Spielen.',
})
