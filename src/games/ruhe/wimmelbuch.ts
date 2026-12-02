import { defineGame } from '../types'

export default defineGame({
  id: 'wimmelbuch',
  title: 'Wimmelbuch-Reise',
  emoji: '🔎',
  category: 'ruhe',
  minAge: 2,
  minutes: 15,
  items: ['Bücher'],
  tags: ['allein', 'leise'],
  order: 440,
  steps: [
    'Schaut zusammen ein Wimmelbuch an.',
    'Stellt Suchaufträge: Wo ist der rote Ballon? Wie viele Hunde siehst du?',
    'Folgt einer Figur über alle Seiten: Was erlebt sie?',
    'Das Kind darf euch Suchaufträge geben.',
  ],
  learn: 'Genaues Hinschauen und Erzählen im ruhigen Tempo.',
})
