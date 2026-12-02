import { defineGame } from '../types'

export default defineGame({
  id: 'bildertagebuch',
  title: 'Bilder-Tagebuch',
  emoji: '📖',
  category: 'papier',
  minAge: 3,
  minutes: 10,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 360,
  steps: [
    'Heftet ein paar Blätter zu einem Heft zusammen.',
    'Jeden Abend malt das Kind ein kleines Bild: Was war heute das Schönste?',
    'Ein Erwachsener schreibt das Datum und einen Satz dazu, den das Kind diktiert.',
    'Am Ende der Woche blättert ihr zusammen durch.',
  ],
  learn: 'Erlebtes festhalten und sich erinnern.',
})
