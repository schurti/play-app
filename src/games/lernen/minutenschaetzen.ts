import { defineGame } from '../types'

export default defineGame({
  id: 'minutenschaetzen',
  title: 'Wie lang ist eine Minute?',
  emoji: '⏱️',
  category: 'lernen',
  minAge: 4,
  minutes: 10,
  items: ['Handy'],
  tags: ['gruppe'],
  order: 680,
  steps: [
    'Startet die Stoppuhr auf dem Handy, ohne dass das Kind die Zahl sieht.',
    'Alle schliessen die Augen. Wer glaubt, dass eine Minute vorbei ist, steht leise auf.',
    'Wer lag am nächsten dran?',
    'Danach: Was schafft man in einer Minute? Hampelmänner zählen, Socken anziehen, Bausteine stapeln …',
  ],
  learn: 'Ein Gefühl für Zeit entwickeln.',
})
