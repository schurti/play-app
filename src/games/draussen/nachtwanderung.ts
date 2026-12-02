import { defineGame } from '../types'

export default defineGame({
  id: 'nachtwanderung',
  title: 'Nachtwanderung',
  emoji: '🌙',
  category: 'draussen',
  minAge: 4,
  minutes: 45,
  items: ['Taschenlampe'],
  tags: ['gruppe'],
  seasons: ['herbst', 'winter'],
  order: 640,
  steps: [
    'Zieht euch warm an und geht in der Dämmerung auf einen bekannten Weg.',
    'Schaltet die Taschenlampen zwischendurch aus: Was hört ihr? Was seht ihr im Mondlicht?',
    'Sucht leuchtende Augen, Fledermäuse oder Glühwürmchen.',
    'Zu Hause gibt es einen warmen Tee.',
  ],
  learn: 'Mut im Dunkeln und Sinne schärfen.',
})
