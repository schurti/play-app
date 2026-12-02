import { defineGame } from '../types'

export default defineGame({
  id: 'tauschtag',
  title: 'Tausch-Tag',
  emoji: '🔄',
  category: 'geschwister',
  minAge: 4,
  minutes: 60,
  items: [],
  tags: ['gruppe'],
  order: 210,
  steps: [
    'Für einen Tag tauschen die Geschwister: den Platz am Tisch, die Lieblingstasse, vielleicht sogar das Bett.',
    'Jeder darf einmal das Ritual des anderen erleben.',
    'Am Abend erzählen beide: Wie war es auf der anderen Seite?',
    'Was möchtest du behalten, was lieber zurücktauschen?',
  ],
  learn: 'Die Sicht des anderen erleben und Neues ausprobieren.',
})
