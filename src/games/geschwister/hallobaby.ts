import { defineGame } from '../types'

export default defineGame({
  id: 'hallobaby',
  title: 'Hallo, Baby!',
  emoji: '🍼',
  category: 'geschwister',
  minAge: 2,
  minutes: 15,
  items: ['Papier', 'Stifte', 'Kuscheltier'],
  tags: ['allein'],
  order: 280,
  steps: [
    'Ein Geschwisterchen kommt bald? Das Kind darf mit dem Baby im Bauch sprechen und ihm ein Lied singen.',
    'Es malt ein Bild für das Baby oder sucht ein Kuscheltier als Willkommensgeschenk aus.',
    'Schaut zusammen Fotos an, als das Kind selbst ein Baby war.',
    'Übt mit einer Puppe: Wie hält man ein Baby? Wie ist man leise?',
  ],
  learn: 'Vorfreude wecken und auf die neue Rolle vorbereiten.',
})
