import { defineGame } from '../types'

export default defineGame({
  id: 'kofferpacken',
  title: 'Ferien-Koffer packen',
  emoji: '🧳',
  category: 'haushalt',
  minAge: 4,
  minutes: 20,
  items: ['Kleider', 'Papier', 'Stifte'],
  tags: ['allein'],
  order: 340,
  steps: [
    'Malt zusammen eine Packliste mit Bildern: Unterhosen, Socken, Pyjama, Zahnbürste, Kuscheltier.',
    'Schreibt dazu, wie viele Stück es braucht.',
    'Das Kind packt seinen Rucksack oder Koffer selbst und hakt ab.',
    'Ein Erwachsener kontrolliert am Schluss mit dem Kind zusammen.',
  ],
  learn: 'Planen, Zählen und Selbständigkeit.',
})
