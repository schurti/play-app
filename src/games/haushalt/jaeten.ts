import { defineGame } from '../types'

export default defineGame({
  id: 'jaeten',
  title: 'Unkraut-Detektiv',
  emoji: '🌱',
  category: 'haushalt',
  minAge: 4,
  minutes: 20,
  items: ['Eimer'],
  tags: ['gruppe'],
  place: 'draussen',
  seasons: ['fruehling', 'sommer'],
  order: 370,
  steps: [
    'Zeigt dem Kind im Beet: Das sind unsere Pflanzen, das ist Unkraut.',
    'Es zieht das Unkraut vorsichtig mit den Wurzeln heraus.',
    'Schaut dabei nach Würmern, Käfern und Schnecken.',
    'Das Unkraut kommt in den Kompost.',
  ],
  learn: 'Pflanzen unterscheiden und im Garten mithelfen.',
})
