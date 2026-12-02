import { defineGame } from '../types'

export default defineGame({
  id: 'zweiinjacke',
  title: 'Zwei in einer Jacke',
  emoji: '🧥',
  category: 'geschwister',
  minAge: 4,
  minutes: 10,
  items: ['Kleider'],
  tags: ['gruppe'],
  order: 290,
  steps: [
    'Zwei Kinder ziehen zusammen eine grosse Jacke an: Jeder steckt nur einen Arm in einen Ärmel.',
    'Jetzt müssen sie zusammen Aufgaben lösen: eine Banane schälen, einen Turm bauen, ein Bild malen.',
    'Jeder hat nur eine Hand frei!',
    'Wie gut klappt es, wenn sie sich absprechen?',
  ],
  learn: 'Zusammenarbeit und viel Lachen.',
})
