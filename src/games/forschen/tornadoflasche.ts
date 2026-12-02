import { defineGame } from '../types'

export default defineGame({
  id: 'tornadoflasche',
  title: 'Tornado in der Flasche',
  emoji: '🌪️',
  category: 'forschen',
  minAge: 5,
  minutes: 15,
  items: ['PET-Flasche', 'Wasser', 'Klebeband', 'Spülmittel'],
  tags: ['allein'],
  order: 670,
  steps: [
    'Füllt eine PET-Flasche zu drei Vierteln mit Wasser und gebt einen Tropfen Spülmittel und etwas Glitzer dazu.',
    'Schraubt den Deckel fest zu.',
    'Dreht die Flasche auf den Kopf und schwenkt sie schnell im Kreis.',
    'Haltet an: In der Flasche dreht sich ein Wirbel wie ein Tornado!',
  ],
  learn: 'Wirbel und Strömungen beobachten.',
})
