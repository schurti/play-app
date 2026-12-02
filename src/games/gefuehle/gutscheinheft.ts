import { defineGame } from '../types'

export default defineGame({
  id: 'gutscheinheft',
  title: 'Gutschein-Heft',
  emoji: '🎀',
  category: 'gefuehle',
  minAge: 4,
  minutes: 25,
  items: ['Papier', 'Stifte'],
  tags: ['allein'],
  order: 400,
  steps: [
    'Faltet und schneidet kleine Karten und heftet sie zusammen.',
    'Das Kind malt Gutscheine für Familienmitglieder: „Eine Umarmung“, „Ich helfe beim Tischdecken“, „Eine Rückenmassage“.',
    'Verschenkt das Heft zum Geburtstag oder einfach so.',
    'Wer einen Gutschein einlöst, bekommt ihn sofort.',
  ],
  learn: 'Schenken ohne Geld und Freude bereiten.',
})
