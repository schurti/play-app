import { defineGame } from '../types'

export default defineGame({
  id: 'kindergegeneltern',
  title: 'Kinder gegen Eltern',
  emoji: '🏆',
  category: 'geschwister',
  minAge: 4,
  minutes: 20,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 300,
  steps: [
    'Die Geschwister bilden ein Team gegen die Erwachsenen.',
    'Spielt kurze Wettkämpfe: Wer baut den höheren Turm? Wer kennt mehr Tiernamen? Wer schafft mehr Hampelmänner?',
    'Die Kinder dürfen sich vor jeder Runde absprechen.',
    'Schreibt die Punkte auf. Die Erwachsenen dürfen gerne knapp verlieren.',
  ],
  learn: 'Geschwister als Team erleben.',
})
