import { defineGame } from '../types'

export default defineGame({
  id: 'roesti',
  title: 'Rösti',
  emoji: '🥔',
  category: 'kochen',
  minAge: 5,
  minutes: 40,
  items: ['Kartoffel', 'Salz', 'Öl'],
  tags: ['gruppe'],
  order: 440,
  steps: [
    'Kocht am Vortag Kartoffeln in der Schale und lasst sie auskühlen.',
    'Das Kind schält sie mit den Fingern und raffelt sie an der Röstiraffel.',
    'Salzen und in einer Bratpfanne mit Öl flach drücken. Ein Erwachsener brät die Rösti goldbraun.',
    'Der grosse Moment: Mit einem Teller wenden!',
  ],
  learn: 'Ein Schweizer Klassiker und sicherer Umgang mit der Raffel.',
  adultNote: 'Am Herd und beim Wenden helfen Erwachsene.',
})
