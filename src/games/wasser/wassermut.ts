import { defineGame } from '../types'

export default defineGame({
  id: 'wassermut',
  title: 'Wasser-Mutproben',
  emoji: '🐟',
  category: 'wasser',
  minAge: 2,
  minutes: 15,
  items: ['Wasser', 'Becher'],
  tags: ['allein'],
  place: 'beides',
  order: 330,
  steps: [
    'In der Badewanne oder im flachen Wasser: Pustet Blubberblasen ins Wasser.',
    'Haltet das Kinn ins Wasser, dann den Mund, dann die Nase.',
    'Giesst einen Becher Wasser über den Kopf – mit Ankündigung!',
    'Für Mutige: Gesicht ganz ins Wasser und wie ein Seestern auf dem Rücken treiben, ihr haltet den Kopf.',
  ],
  learn: 'Wassergewöhnung als Vorbereitung fürs Schwimmen.',
  adultNote: 'Kinder im Wasser nie aus den Augen lassen, auch nicht kurz.',
})
