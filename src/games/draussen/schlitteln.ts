import { defineGame } from '../types'

export default defineGame({
  id: 'schlitteln',
  title: 'Schlittel-Rennen',
  emoji: '🛷',
  category: 'draussen',
  minAge: 4,
  minutes: 60,
  items: [],
  tags: ['gruppe'],
  seasons: ['winter'],
  order: 540,
  steps: [
    'Sucht einen sicheren Schlittelhang ohne Strasse am Ende.',
    'Übt zuerst: lenken mit den Füssen, bremsen mit den Absätzen.',
    'Fahrt nebeneinander um die Wette – oder macht eine Zeitmessung.',
    'Zum Aufwärmen: Wer zieht den Schlitten am schnellsten wieder hoch?',
  ],
  learn: 'Gleichgewicht, Lenken und Wintersport.',
  adultNote: 'Kinder mit Helm schlitteln lassen und nie kopfvoran.',
})
