import { defineGame } from '../types'

export default defineGame({
  id: 'wortdestages',
  title: 'Wort des Tages',
  emoji: '✨',
  category: 'sprache',
  minAge: 5,
  minutes: 5,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe', 'leise'],
  order: 380,
  steps: [
    'Wählt am Morgen ein besonderes, echtes Wort: „gigantisch“, „erschöpft“, „neugierig“, „blitzschnell“.',
    'Erklärt, was es bedeutet, und schreibt es gross an den Kühlschrank.',
    'Wer das Wort im Laufe des Tages richtig benutzt, bekommt einen Strich.',
    'Am Abend: Wer hat es am meisten gebraucht?',
  ],
  learn: 'Den Wortschatz mit neuen Wörtern erweitern.',
})
