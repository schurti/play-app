import { defineGame } from '../types'

export default defineGame({
  id: 'fotosafari',
  title: 'Foto-Safari',
  emoji: '📷',
  category: 'unterwegs',
  minAge: 5,
  minutes: 30,
  items: ['Handy'],
  tags: ['allein', 'gruppe'],
  place: 'beides',
  order: 260,
  steps: [
    'Das Kind bekommt einen Auftrag: Fotografiere etwas Rundes, etwas Gelbes, einen Buchstaben, ein Gesicht in einem Ding.',
    'Unterwegs macht es die Fotos mit dem Handy.',
    'Zu Hause schaut ihr die Bilder an und das Kind erzählt dazu.',
    'Druckt das schönste Bild aus.',
  ],
  learn: 'Genau hinschauen und mit Bildern erzählen.',
})
