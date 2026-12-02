import { defineGame } from '../types'

export default defineGame({
  id: 'baumklettern',
  title: 'Baum-Klettern',
  emoji: '🌲',
  category: 'draussen',
  minAge: 5,
  minutes: 20,
  items: [],
  tags: ['allein', 'gruppe'],
  order: 600,
  steps: [
    'Sucht einen Baum mit tiefen, dicken Ästen.',
    'Das Kind klettert so hoch, wie es sich sicher fühlt. Drei Gliedmassen halten immer fest.',
    'Erwachsene stehen darunter, helfen aber nicht beim Hochklettern – nur beim Herunterkommen.',
    'Wie sieht die Welt von oben aus?',
  ],
  learn: 'Kraft, Mut und eigene Grenzen einschätzen.',
  adultNote:
    'Nur auf gesunde, dicke Äste steigen und nicht höher, als man selbst wieder herunterkommt.',
})
