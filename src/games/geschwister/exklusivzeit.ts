import { defineGame } from '../types'

export default defineGame({
  id: 'exklusivzeit',
  title: 'Eins-zu-eins-Zeit',
  emoji: '⏰',
  category: 'geschwister',
  minAge: 2,
  minutes: 20,
  items: [],
  tags: ['allein'],
  order: 180,
  steps: [
    'Jedes Kind bekommt regelmässig eine feste Zeit allein mit einem Erwachsenen, zum Beispiel 15 Minuten am Abend.',
    'Das Kind bestimmt, was ihr macht: spielen, vorlesen, reden, kuscheln.',
    'Das Handy bleibt weg, die Geschwister werden in dieser Zeit anders betreut.',
    'Gebt der Zeit einen Namen: „Lena-Zeit“, „Tim-Zeit“.',
  ],
  learn: 'Jedes Kind fühlt sich gesehen – das entspannt auch die Geschwister.',
})
