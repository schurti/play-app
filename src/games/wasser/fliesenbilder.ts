import { defineGame } from '../types'

export default defineGame({
  id: 'fliesenbilder',
  title: 'Fliesen-Bilder',
  emoji: '🛁',
  category: 'wasser',
  minAge: 2,
  minutes: 15,
  items: ['Schwamm', 'Wasser'],
  tags: ['allein'],
  order: 270,
  steps: [
    'Schneidet dünne Schwämme oder Moosgummi in Formen: Kreise, Fische, Sterne, Häuser.',
    'In der Badewanne werden sie nass gemacht.',
    'Nass kleben sie an den Fliesen! Das Kind legt Bilder und Muster.',
    'Kann das Kind eine Geschichte mit den Formen erzählen?',
  ],
  learn: 'Formen legen, Fantasie und Feinmotorik.',
})
