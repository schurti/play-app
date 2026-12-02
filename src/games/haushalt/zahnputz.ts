import { defineGame } from '../types'

export default defineGame({
  id: 'zahnputz',
  title: 'Zahnputz-Detektiv',
  emoji: '🦷',
  category: 'haushalt',
  minAge: 4,
  minutes: 10,
  items: ['Spiegel'],
  tags: ['allein'],
  order: 230,
  steps: [
    'Besorgt Färbetabletten aus der Apotheke. Das Kind kaut eine nach dem Zähneputzen.',
    'Im Spiegel sieht es: Wo ist noch Belag? Die Stellen leuchten rot oder blau.',
    'Putzt die Stellen nach, bis alles weg ist.',
    'Merkt euch: Welche Zähne vergisst du oft?',
  ],
  learn: 'Gründlich Zähne putzen lernen.',
})
