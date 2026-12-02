import { defineGame } from '../types'

export default defineGame({
  id: 'herzschlag',
  title: 'Herzschlag-Detektiv',
  emoji: '❤️',
  category: 'forschen',
  minAge: 4,
  minutes: 15,
  items: ['WC-Rollen', 'Handy'],
  tags: ['gruppe'],
  order: 380,
  steps: [
    'Haltet eine Papierrolle an die Brust eines anderen und horcht: Bumm-bumm!',
    'Sucht den Puls am Handgelenk oder am Hals und zählt zehn Sekunden lang.',
    'Jetzt 30 Hampelmänner machen und nochmals zählen. Was hat sich verändert?',
    'Vergleicht: Schlägt das Herz von Kindern schneller als das von Erwachsenen?',
  ],
  learn: 'Den eigenen Körper erforschen und Puls messen.',
})
