import { defineGame } from '../types'

export default defineGame({
  id: 'periskop',
  title: 'Periskop',
  emoji: '🔭',
  category: 'forschen',
  minAge: 6,
  minutes: 40,
  items: ['Karton', 'Spiegel', 'Klebeband'],
  tags: ['allein'],
  order: 550,
  steps: [
    'Nehmt einen langen, schmalen Karton (z. B. von Folie) oder baut einen aus Karton.',
    'Schneidet oben vorne und unten hinten je ein Fenster.',
    'Klebt hinter beide Fenster einen kleinen Spiegel im 45-Grad-Winkel.',
    'Schaut unten hinein: Ihr seht über Tische und um Ecken!',
  ],
  learn: 'Wie Spiegel Licht umlenken.',
})
