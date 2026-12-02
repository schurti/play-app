import { defineGame } from '../types'

export default defineGame({
  id: 'bachforscher',
  title: 'Bach-Forscher',
  emoji: '🦐',
  category: 'draussen',
  minAge: 5,
  minutes: 30,
  items: ['Becher', 'Lupe'],
  tags: ['gruppe'],
  seasons: ['sommer'],
  order: 690,
  steps: [
    'Geht an einen kleinen, flachen Bach.',
    'Dreht vorsichtig Steine um: Wer wohnt darunter? Bachflohkrebse, Köcherfliegenlarven, Schnecken.',
    'Setzt die Tiere kurz in einen Becher mit Bachwasser und schaut sie mit der Lupe an.',
    'Danach bringt ihr alle zurück und legt die Steine wieder hin.',
  ],
  learn: 'Lebewesen im Wasser entdecken und respektvoll behandeln.',
  adultNote: 'Kinder nicht unbeaufsichtigt am Wasser lassen.',
})
