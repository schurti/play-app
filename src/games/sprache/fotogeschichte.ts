import { defineGame } from '../types'

export default defineGame({
  id: 'fotogeschichte',
  title: 'Fotos erzählen',
  emoji: '📸',
  category: 'sprache',
  minAge: 4,
  minutes: 15,
  items: ['Handy'],
  tags: ['allein', 'leise'],
  order: 340,
  steps: [
    'Schaut zusammen Fotos von einem Ausflug oder den Ferien an.',
    'Das Kind ist der Reiseführer und erzählt zu jedem Bild: Wo waren wir? Was ist passiert?',
    'Fragt nach Gefühlen und Kleinigkeiten: Wie hat es dort gerochen?',
    'Nehmt die Erzählung als Sprachnachricht für die Grosseltern auf.',
  ],
  learn: 'Erlebtes in der richtigen Reihenfolge erzählen.',
})
