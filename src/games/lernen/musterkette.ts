import { defineGame } from '../types'

export default defineGame({
  id: 'musterkette',
  title: 'Muster-Kette',
  emoji: '📿',
  category: 'lernen',
  minAge: 2,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 1080,
  steps: [
    'Wählt oben das Alter. Die Aufgaben passen sich danach von selbst an.',
    'Schaut die Kette an: Was wiederholt sich? Tippt an, was als Nächstes kommt.',
    'Mit 5 Jahren ändern sich Form und Farbe getrennt, und manchmal fehlt ein Glied in der Mitte.',
    'Ab 6 Jahren sind es Zahlenreihen. Der Tipp 💡 zeigt den Teil, der sich wiederholt, oder die Abstände.',
  ],
  learn: 'Regeln erkennen und fortsetzen, die Grundlage für Mathematik.',
  adultNote:
    'Ein Spiel am Bildschirm: Danach legt ihr echte Muster mit Wäscheklammern.',
  tool: 'pattern',
  realGame: 'muster',
})
