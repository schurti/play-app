import { defineGame } from '../types'

export default defineGame({
  id: 'lochkamera',
  title: 'Lochkamera',
  emoji: '📷',
  category: 'forschen',
  minAge: 6,
  minutes: 30,
  items: ['Karton', 'Alufolie', 'Backpapier', 'Klebeband', 'Decke'],
  tags: ['allein'],
  order: 560,
  steps: [
    'Schneidet in die Seiten einer Schachtel zwei Löcher.',
    'Über das eine klebt ihr Alufolie und stecht ein winziges Loch hinein. Über das gegenüberliegende Backpapier.',
    'Deckt euch und die Schachtel mit einer Decke zu und schaut auf das Backpapier, während das Loch auf ein helles Fenster zeigt.',
    'Das Bild steht auf dem Kopf! So funktioniert das Auge.',
  ],
  learn: 'Wie Licht ein Bild erzeugt.',
})
