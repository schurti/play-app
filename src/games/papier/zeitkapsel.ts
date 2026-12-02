import { defineGame } from '../types'

export default defineGame({
  id: 'zeitkapsel',
  title: 'Zeitkapsel',
  emoji: '📦',
  category: 'papier',
  minAge: 4,
  minutes: 30,
  items: ['Papier', 'Stifte', 'Karton', 'Klebeband'],
  tags: ['allein'],
  order: 390,
  steps: [
    'Das Kind malt und erzählt auf Blätter: Mein Lieblingsessen, meine Freunde, was ich werden will, wie gross ich bin.',
    'Zeichnet den Umriss der Hand und legt ein Foto dazu.',
    'Packt alles in eine Schachtel, klebt sie zu und schreibt das Datum in einem Jahr darauf.',
    'Versteckt sie gut – und öffnet sie nächstes Jahr zusammen.',
  ],
  learn: 'Sich selbst wahrnehmen und Veränderung erleben.',
})
