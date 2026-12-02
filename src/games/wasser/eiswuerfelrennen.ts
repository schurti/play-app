import { defineGame } from '../types'

export default defineGame({
  id: 'eiswuerfelrennen',
  title: 'Eiswürfel-Schmelz-Rennen',
  emoji: '🧊',
  category: 'wasser',
  minAge: 3,
  minutes: 15,
  items: ['Teller', 'Salz'],
  tags: ['gruppe'],
  order: 280,
  steps: [
    'Jeder bekommt einen gleich grossen Eiswürfel auf einen Teller.',
    'Wer bringt seinen zuerst zum Schmelzen? Erlaubt sind Hände, Atem, Reiben – aber kein heisses Wasser!',
    'Probiert danach: Was passiert mit Salz auf dem Eis?',
    'Warum schmilzt es in der Hand schneller als auf dem Teller?',
  ],
  learn: 'Wärme, Schmelzen und Ausprobieren.',
})
