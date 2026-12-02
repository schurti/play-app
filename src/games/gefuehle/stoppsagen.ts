import { defineGame } from '../types'

export default defineGame({
  id: 'stoppsagen',
  title: 'Stopp! Ich will das nicht.',
  emoji: '✋',
  category: 'gefuehle',
  minAge: 3,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 250,
  steps: [
    'Übt eine starke Stopp-Haltung: fester Stand, Hand nach vorne, laut und klar „Stopp!“ sagen.',
    'Spielt Situationen: Jemand kitzelt zu lange, nimmt ein Spielzeug weg, kommt zu nah.',
    'Das Kind sagt Stopp, und ihr hört sofort auf. Dann wird getauscht.',
    'Besprecht: Bei wem kannst du Hilfe holen, wenn jemand nicht aufhört?',
  ],
  learn: 'Eigene Grenzen spüren und klar ausdrücken.',
})
