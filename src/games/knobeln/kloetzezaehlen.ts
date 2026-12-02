import { defineGame } from '../types'

export default defineGame({
  id: 'kloetzezaehlen',
  title: 'Wie viele Klötze?',
  emoji: '🧊',
  category: 'knobeln',
  minAge: 5,
  minutes: 10,
  items: ['Bausteine'],
  tags: ['allein', 'gruppe'],
  order: 370,
  steps: [
    'Baut heimlich einen kleinen Bau aus gleich grossen Klötzen – mit Steinen, die von vorne nicht zu sehen sind.',
    'Das Kind schaut von einer Seite: Wie viele Klötze sind es?',
    'Dann darf es herumgehen und von oben schauen. Neue Schätzung!',
    'Abbauen und nachzählen.',
  ],
  learn: 'Räumliches Vorstellungsvermögen.',
})
