import { defineGame } from '../types'

export default defineGame({
  id: 'kartoffelstock',
  title: 'Kartoffelstock stampfen',
  emoji: '🥔',
  category: 'kochen',
  minAge: 3,
  minutes: 30,
  items: ['Kartoffel', 'Töpfe', 'Salz'],
  tags: ['gruppe'],
  order: 240,
  steps: [
    'Kocht geschälte Kartoffeln weich.',
    'Abgiessen übernehmen die Erwachsenen, das Kind gibt Milch, Butter und Salz dazu.',
    'Mit dem Stampfer kräftig stampfen – das macht Muskeln!',
    'Formt mit dem Löffel eine Mulde für die Sauce – einen See im Kartoffelberg.',
  ],
  learn: 'Kraft einsetzen und sehen, wie Kartoffeln sich verändern.',
  adultNote: 'Kochen und Abgiessen übernehmen die Erwachsenen.',
})
