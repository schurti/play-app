import { defineGame } from '../types'

export default defineGame({
  id: 'gemuesesuppe',
  title: 'Gemüse-Suppe',
  emoji: '🍲',
  category: 'kochen',
  minAge: 4,
  minutes: 45,
  items: ['Töpfe', 'Kartoffel', 'Salz', 'Wasser'],
  tags: ['gruppe'],
  seasons: ['herbst', 'winter'],
  order: 210,
  steps: [
    'Wascht Gemüse: Rüebli, Lauch, Kartoffeln, Sellerie.',
    'Das Kind schält mit einem Sparschäler und schneidet mit einem Kindermesser kleine Würfel.',
    'Ein Erwachsener dünstet alles an, giesst Wasser dazu und würzt.',
    'Kochen lassen, bis alles weich ist – dann mit Brot geniessen.',
  ],
  learn: 'Gemüse kennen, schneiden und Geduld beim Kochen.',
  adultNote: 'Am Herd und mit heissem Wasser arbeiten die Erwachsenen.',
})
