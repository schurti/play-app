import { defineGame } from '../types'

export default defineGame({
  id: 'wrapschnecken',
  title: 'Wrap-Schnecken',
  emoji: '🌯',
  category: 'kochen',
  minAge: 4,
  minutes: 20,
  items: ['Teller'],
  tags: ['allein', 'gruppe'],
  order: 310,
  steps: [
    'Bestreicht eine Tortilla mit Frischkäse.',
    'Legt Gurke, Rüebli, Käse oder Schinken in dünnen Streifen darauf.',
    'Das Kind rollt alles fest auf.',
    'In Scheiben schneiden: Fertig sind die Schnecken – wie Sushi!',
  ],
  learn: 'Belegen, Rollen und Schneiden.',
  adultNote: 'Das Schneiden in Scheiben übernimmt ein Erwachsener.',
})
