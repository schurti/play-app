import { defineGame } from '../types'

export default defineGame({
  id: 'aufloesen',
  title: 'Was löst sich auf?',
  emoji: '🧂',
  category: 'forschen',
  minAge: 3,
  minutes: 15,
  items: ['Gläser', 'Wasser', 'Salz', 'Reis', 'Löffel', 'Mehl'],
  tags: ['allein', 'gruppe'],
  order: 540,
  steps: [
    'Stellt mehrere Gläser mit Wasser bereit.',
    'Gebt in jedes etwas anderes: Salz, Zucker, Reis, Mehl, Sand, Öl.',
    'Rührt um und vermutet vorher: Verschwindet es oder bleibt es sichtbar?',
    'Was passiert mit warmem Wasser? Wo ist das Salz hin – schmeckt mal!',
  ],
  learn: 'Lösungen und Gemische unterscheiden.',
})
