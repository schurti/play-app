import { defineGame } from '../types'

export default defineGame({
  id: 'raebeliechtliumzug',
  title: 'Räbeliechtli-Umzug',
  emoji: '🕯️',
  category: 'draussen',
  minAge: 2,
  minutes: 30,
  items: ['Taschenlampe'],
  tags: ['gruppe'],
  seasons: ['herbst'],
  occasions: ['raebeliechtli'],
  order: 800,
  steps: [
    'Wartet, bis es eindunkelt, und nehmt eure Räbeliechtli oder Taschenlampen mit.',
    'Lauft langsam eine kleine Runde ums Haus oder durchs Quartier.',
    'Singt dazu „Räbeliechtli, Räbeliechtli, wo gosch hii?“.',
    'Unterwegs: Wer findet die meisten beleuchteten Fenster? Wer sieht den Mond?',
  ],
  learn: 'Brauchtum, Singen und die Stimmung im Dunkeln.',
  variants: 'Mit Nachbarskindern wird daraus ein richtiger kleiner Umzug.',
  adultNote:
    'Leuchtwesten oder Reflektoren tragen, wenn ihr an Strassen entlang lauft.',
})
