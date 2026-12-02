import { defineGame } from '../types'

export default defineGame({
  id: 'samenkugeln',
  title: 'Samen-Kugeln',
  emoji: '🌼',
  category: 'draussen',
  minAge: 4,
  minutes: 20,
  items: ['Wasser', 'Schüssel'],
  tags: ['allein', 'gruppe'],
  seasons: ['fruehling'],
  order: 410,
  steps: [
    'Mischt in einer Schüssel Erde, etwas Tonerde oder Lehm und Wildblumensamen.',
    'Gebt nach und nach Wasser dazu und knetet kleine Kugeln.',
    'Lasst sie einen Tag trocknen.',
    'Werft sie an kahle Stellen im Garten oder in Blumentöpfe. Was wächst in ein paar Wochen?',
  ],
  learn: 'Pflanzen und ihr Wachstum erleben.',
  adultNote:
    'Nur einheimische Wildblumensamen verwenden und nicht auf fremden Grundstücken werfen.',
})
