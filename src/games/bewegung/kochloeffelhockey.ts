import { defineGame } from '../types'

export default defineGame({
  id: 'kochloeffelhockey',
  title: 'Kochlöffel-Hockey',
  emoji: '🥄',
  category: 'bewegung',
  minAge: 4,
  minutes: 15,
  items: ['Löffel', 'Ping-Pong-Bälle', 'Karton'],
  tags: ['gruppe'],
  order: 620,
  steps: [
    'Jeder bekommt einen Kochlöffel als Hockeyschläger.',
    'Ein Ping-Pong-Ball ist der Puck. Zwei Schachteln liegen auf der Seite als Tore.',
    'Auf glattem Boden wird gespielt: Nur der Löffel darf den Ball berühren.',
    'Wer zuerst fünf Tore hat, gewinnt.',
  ],
  learn: 'Geschicklichkeit, Zielen und Reaktion.',
})
