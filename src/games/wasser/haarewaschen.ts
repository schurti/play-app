import { defineGame } from '../types'

export default defineGame({
  id: 'haarewaschen',
  title: 'Haare waschen ohne Tränen',
  emoji: '🧴',
  category: 'wasser',
  minAge: 2,
  minutes: 10,
  items: ['Becher', 'Handtuch', 'Spiegel'],
  tags: ['allein'],
  order: 360,
  steps: [
    'Macht aus dem Haarewaschen ein Spiel: Das Kind ist beim Coiffeur oder wird zum Schaum-Monster.',
    'Ein trockener Waschlappen auf den Augen schützt vor Shampoo.',
    'Das Kind darf mit einem Becher selbst Wasser über den Hinterkopf giessen.',
    'Zählt laut bis zehn – dann ist es geschafft. Spiegel zum Bewundern bereithalten!',
  ],
  learn: 'Sicherheit und Selbstbestimmung beim Baden.',
})
