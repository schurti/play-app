import { defineGame } from '../types'

export default defineGame({
  id: 'tellerfrisbee',
  title: 'Teller-Frisbee',
  emoji: '🛸',
  category: 'bewegung',
  minAge: 4,
  minutes: 15,
  items: ['Teller'],
  tags: ['gruppe'],
  place: 'draussen',
  order: 870,
  steps: [
    'Klebt zwei Papierteller mit der Oberseite gegeneinander und verziert sie.',
    'Werft den Teller flach aus dem Handgelenk.',
    'Wer fängt ihn? Wer wirft am weitesten?',
    'Stellt Ziele auf, zum Beispiel einen Wäschekorb.',
  ],
  learn: 'Wurftechnik und Fangen.',
})
