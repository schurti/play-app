import { defineGame } from '../types'

export default defineGame({
  id: 'geburtstagskreis',
  title: 'Geburtstags-Kreis',
  emoji: '🎂',
  category: 'lernen',
  minAge: 4,
  minutes: 20,
  items: ['Papier', 'Stifte', 'Klebeband'],
  tags: ['gruppe'],
  order: 840,
  steps: [
    'Schreibt die zwölf Monate auf Zettel und legt sie im Kreis auf den Boden.',
    'Zu jedem Monat malt ihr, was dann passiert: Schnee, Ostern, Badi, Laub …',
    'Wer hat wann Geburtstag? Legt Fotos oder Namenszettel zum richtigen Monat.',
    'Lauft im Kreis: Wie viele Monate noch bis zu deinem Geburtstag?',
  ],
  learn: 'Monate und den Jahreskreis kennenlernen.',
})
