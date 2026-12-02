import { defineGame } from '../types'

export default defineGame({
  id: 'schoggipudding',
  title: 'Schoggi-Pudding',
  emoji: '🥣',
  category: 'kochen',
  minAge: 4,
  minutes: 25,
  items: ['Töpfe', 'Maisstärke', 'Schüssel', 'Löffel'],
  tags: ['gruppe'],
  order: 410,
  steps: [
    'Mischt in einer Schüssel Maisstärke, Zucker, Kakao und etwas kalte Milch glatt.',
    'Erhitzt die restliche Milch im Topf.',
    'Das Kind giesst die Mischung dazu, während ein Erwachsener rührt.',
    'Rühren, bis es dick wird. In Schälchen füllen, abkühlen lassen – und warten ist das Schwierigste!',
  ],
  learn: 'Flüssig wird fest: Kochen mit Stärke.',
  adultNote: 'Der Topf mit der heissen Milch bleibt bei den Erwachsenen.',
})
