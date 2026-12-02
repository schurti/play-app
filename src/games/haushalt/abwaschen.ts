import { defineGame } from '../types'

export default defineGame({
  id: 'abwaschen',
  title: 'Abwasch-Profi',
  emoji: '🍽️',
  category: 'haushalt',
  minAge: 3,
  minutes: 20,
  items: ['Spülmittel', 'Schwamm', 'Teller', 'Becher', 'Handtuch'],
  tags: ['allein', 'gruppe'],
  order: 210,
  steps: [
    'Stellt einen Schemel ans Spülbecken und lasst warmes Wasser mit Spülmittel ein.',
    'Das Kind wäscht unzerbrechliches Geschirr: Plastikteller, Becher, Löffel.',
    'Ein zweites Becken mit klarem Wasser zum Spülen, dann auf das Abtropfgitter.',
    'Abtrocknen und einräumen – wer weiss, wohin alles gehört?',
  ],
  learn: 'Selbständigkeit und Ordnung in der Küche.',
  adultNote: 'Messer und Glas übernehmen Erwachsene.',
})
