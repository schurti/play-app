import { defineGame } from '../types'

export default defineGame({
  id: 'wasistanders',
  title: 'Was ist anders an mir?',
  emoji: '👓',
  category: 'knobeln',
  minAge: 4,
  minutes: 10,
  items: ['Kleider'],
  tags: ['gruppe'],
  order: 260,
  steps: [
    'Ein Kind schaut eine Person 30 Sekunden lang genau an.',
    'Dann dreht es sich um. Die Person verändert drei Dinge: Brille ab, Ärmel hochkrempeln, Socke ausziehen.',
    'Umdrehen: Was ist anders?',
    'Danach wechselt ihr ab. Wer findet alles?',
  ],
  learn: 'Genau beobachten und sich Details merken.',
  variants: 'Ganzes Zimmer: Drei Dinge im Raum verschieben.',
})
