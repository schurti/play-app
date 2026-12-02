import { defineGame } from '../types'

export default defineGame({
  id: 'janeinverbot',
  title: 'Ja-Nein-Verbot',
  emoji: '🤐',
  category: 'sprache',
  minAge: 5,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 250,
  steps: [
    'Ein Kind wird befragt. Es darf weder „Ja“ noch „Nein“ sagen – auch nicht nicken oder den Kopf schütteln!',
    'Die anderen stellen schnell Fragen: „Bist du ein Kind?“ – „Das stimmt.“',
    'Wer doch Ja oder Nein sagt, ist ausgeschieden und wird Fragesteller.',
    'Wie lange schafft ihr es?',
  ],
  learn: 'Schnell denken und andere Wörter finden.',
})
