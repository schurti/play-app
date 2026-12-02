import { defineGame } from '../types'

export default defineGame({
  id: 'reparieren',
  title: 'Reparatur-Werkstatt',
  emoji: '🔧',
  category: 'haushalt',
  minAge: 5,
  minutes: 30,
  items: ['Leim', 'Klebeband', 'Kuscheltier'],
  tags: ['gruppe'],
  order: 310,
  steps: [
    'Sammelt kaputte Sachen: ein Spielzeug mit lockerer Schraube, ein zerrissenes Buch, ein Kuscheltier mit Loch.',
    'Richtet eine Werkstatt ein mit Schraubenzieher, Leim, Klebeband, Nadel und Faden.',
    'Repariert gemeinsam: Was braucht welches Werkzeug?',
    'Das Kind ist der Chef-Mechaniker und erklärt, was es gemacht hat.',
  ],
  learn: 'Werkzeuge kennen und Sachen wertschätzen.',
  adultNote:
    'Nadel und Schraubenzieher nur gemeinsam benutzen und danach wegräumen.',
})
