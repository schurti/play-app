import { defineGame } from '../types'

export default defineGame({
  id: 'blumenstrauss',
  title: 'Blumenstrauss binden',
  emoji: '🌷',
  category: 'haushalt',
  minAge: 4,
  minutes: 20,
  items: ['Schnur', 'Gläser', 'Wasser'],
  tags: ['allein'],
  place: 'beides',
  seasons: ['fruehling', 'sommer'],
  order: 350,
  steps: [
    'Pflückt im Garten oder auf der Wiese Blumen und Gräser – oder kauft ein paar Stiele.',
    'Legt sie nach Farbe und Länge auf den Tisch.',
    'Das Kind ordnet sie zu einem Strauss: die langen in die Mitte, die kurzen nach aussen.',
    'Bindet ihn mit Schnur zusammen und stellt ihn ins Wasser – oder verschenkt ihn.',
  ],
  learn: 'Gestalten mit Pflanzen und anderen eine Freude machen.',
})
