import { defineGame } from '../types'

export default defineGame({
  id: 'papiertheater',
  title: 'Papier-Theater',
  emoji: '🎬',
  category: 'sprache',
  minAge: 5,
  minutes: 30,
  items: ['Karton', 'Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 460,
  steps: [
    'Schneidet in einen Schuhkarton-Deckel ein grosses Fenster: Das ist die Bühne.',
    'Malt eine Geschichte auf mehrere Blätter, die genau ins Fenster passen.',
    'Steckt die Bilder hinter das Fenster und zieht eines nach dem anderen heraus.',
    'Zu jedem Bild erzählt das Kind, was passiert.',
  ],
  learn: 'Eine Geschichte in Bildern planen und erzählen.',
})
