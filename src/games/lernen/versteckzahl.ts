import { defineGame } from '../types'

export default defineGame({
  id: 'versteckzahl',
  title: 'Wie viele sind versteckt?',
  emoji: '🫣',
  category: 'lernen',
  minAge: 4,
  minutes: 10,
  items: ['Becher', 'Bohnen'],
  tags: ['gruppe', 'leise'],
  order: 640,
  steps: [
    'Legt eine bestimmte Anzahl Bohnen auf den Tisch, zum Beispiel 6. Zählt sie gemeinsam.',
    'Das Kind schliesst die Augen. Ihr versteckt einige Bohnen unter einem Becher.',
    'Augen auf: Wie viele liegen noch da? Wie viele sind also unter dem Becher?',
    'Becher hoch und nachzählen. Dann tauscht ihr die Rollen.',
  ],
  learn: 'Zahlen zerlegen und erste Minus-Rechnungen.',
  variants: 'Leichter: mit 3 oder 4 Bohnen starten. Schwieriger: bis 10.',
})
