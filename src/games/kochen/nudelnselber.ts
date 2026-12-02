import { defineGame } from '../types'

export default defineGame({
  id: 'nudelnselber',
  title: 'Nudeln selber machen',
  emoji: '🍝',
  category: 'kochen',
  minAge: 5,
  minutes: 60,
  items: ['Mehl', 'Ei', 'Salz', 'Schüssel', 'Töpfe'],
  tags: ['gruppe'],
  order: 260,
  steps: [
    'Macht einen Mehlberg mit einer Mulde und schlagt Eier hinein.',
    'Das Kind rührt mit einer Gabel von innen nach aussen, dann wird kräftig geknetet.',
    'Wallt den Teig mit dem Wallholz dünn aus und schneidet Streifen mit einem Messer oder Pizzaschneider.',
    'In Salzwasser ein paar Minuten kochen. Selbstgemacht schmeckt besser!',
  ],
  learn: 'Kneten, Auswallen und sehen, woraus Nudeln bestehen.',
  adultNote:
    'Das Messer und das kochende Salzwasser bleiben bei den Erwachsenen.',
})
