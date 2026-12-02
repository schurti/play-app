import { defineGame } from '../types'

export default defineGame({
  id: 'dreidinge',
  title: 'Drei Dinge holen',
  emoji: '🛒',
  category: 'lernen',
  minAge: 3,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 880,
  steps: [
    'Sagt dem Kind drei Dinge, die es holen soll: „Bring einen Löffel, eine Socke und ein Buch.“',
    'Das Kind läuft los, ohne dass ihr es wiederholt.',
    'Hat es alles? Dann kommt eine Runde mit vier Dingen.',
    'Tauscht: Jetzt gibt das Kind euch den Auftrag.',
  ],
  learn: 'Zuhören und sich Dinge merken.',
  variants:
    'Schwieriger: Dinge mit Farbe oder Ort: „die rote Socke aus dem Badezimmer“.',
})
