import { defineGame } from '../types'

export default defineGame({
  id: 'hoerspiel',
  title: 'Hörspiel aufnehmen',
  emoji: '🎤',
  category: 'sprache',
  minAge: 5,
  minutes: 30,
  items: ['Handy', 'Töpfe', 'Papier'],
  tags: ['gruppe'],
  order: 370,
  steps: [
    'Denkt euch eine kurze Geschichte mit zwei oder drei Figuren aus.',
    'Verteilt die Rollen und übt die Sätze.',
    'Macht Geräusche dazu: Topfdeckel für Donner, Schritte, knisterndes Papier für Feuer.',
    'Nehmt alles mit dem Handy auf und hört euer Hörspiel zusammen an.',
  ],
  learn: 'Ausdrucksvoll sprechen und Geschichten gestalten.',
})
