import { defineGame } from '../types'

export default defineGame({
  id: 'baumertasten',
  title: 'Mein Baum',
  emoji: '🌳',
  category: 'draussen',
  minAge: 4,
  minutes: 15,
  items: ['Tuch'],
  tags: ['gruppe', 'leise'],
  order: 500,
  steps: [
    'Verbindet einem Kind die Augen und führt es vorsichtig zu einem Baum.',
    'Es ertastet den Baum: Rinde, Äste, Moos, wie dick ist der Stamm?',
    'Führt es auf Umwegen zurück und nehmt die Augenbinde ab.',
    'Findet es seinen Baum wieder?',
  ],
  learn: 'Tastsinn schärfen und Vertrauen aufbauen.',
})
