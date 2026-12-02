import { defineGame } from '../types'

export default defineGame({
  id: 'dinoland',
  title: 'Dino-Land',
  emoji: '🦖',
  category: 'rollen',
  minAge: 3,
  minutes: 30,
  items: ['Decke', 'Kissen', 'Eierkarton'],
  tags: ['allein', 'gruppe'],
  order: 530,
  steps: [
    'Baut mit Decken und Kissen eine Urzeit-Landschaft: Berge, Höhlen, ein Vulkan aus einem Karton.',
    'Setzt Dinosaurier-Figuren hinein – oder Kuscheltiere als Dinos.',
    'Versteckt Dino-Eier aus Papier oder Eierkarton.',
    'Spielt: Wer frisst Pflanzen, wer jagt? Was passiert, wenn der Vulkan ausbricht?',
  ],
  learn: 'Wissen über Dinosaurier und fantasievolles Spiel.',
})
