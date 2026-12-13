import { defineGame } from '../types'

export default defineGame({
  id: 'formenlegen',
  title: 'Formen-Legen',
  emoji: '🔷',
  category: 'knobeln',
  minAge: 2,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 540,
  steps: [
    'Wählt oben das Alter. Die Bilder passen sich danach von selbst an.',
    'Tippt eine Form an und dann ihren Platz im Umriss, oder zieht sie mit dem Finger hin.',
    'Die Kleinsten legen 2 oder 3 Formen, jeder Platz ist eingezeichnet. Später werden es bis zu 6.',
    'Ab 6 Jahren gibt es nur noch den Umriss, und manche Formen muss man zuerst drehen. Der Tipp 💡 zeigt die Plätze.',
  ],
  learn: 'Formen erkennen, vergleichen und in Gedanken drehen.',
  adultNote:
    'Ein Spiel am Bildschirm: Danach schneidet ihr ein Tangram aus Papier und legt eigene Bilder.',
  tool: 'figure',
  realGame: 'tangram',
})
