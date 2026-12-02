import { defineGame } from '../types'

export default defineGame({
  id: 'fussmalen',
  title: 'Malen mit den Füssen',
  emoji: '🦶',
  category: 'malen',
  minAge: 3,
  minutes: 15,
  items: ['Papier', 'Stifte', 'Klebeband'],
  tags: ['allein', 'gruppe'],
  order: 370,
  steps: [
    'Klebt ein grosses Papier am Boden fest.',
    'Klemmt einen dicken Stift zwischen die Zehen.',
    'Malt ein Haus, eine Sonne oder den eigenen Namen.',
    'Wie fühlt es sich an? Wer errät, was die anderen gemalt haben?',
  ],
  learn: 'Füsse geschickt machen und Lachen über krumme Linien.',
})
