import { defineGame } from '../types'

export default defineGame({
  id: 'steigern',
  title: 'Gross, grösser, am grössten',
  emoji: '🐘',
  category: 'sprache',
  minAge: 4,
  minutes: 10,
  items: ['Bausteine', 'Kuscheltier'],
  tags: ['gruppe', 'leise'],
  order: 320,
  steps: [
    'Legt drei ähnliche Dinge nebeneinander: drei Kuscheltiere, drei Türme, drei Schuhe.',
    'Das Kind beschreibt: Der Hase ist klein, der Bär ist kleiner, die Maus ist am kleinsten.',
    'Weiter mit schnell, laut, schwer, lang.',
    'Lustige Fehler korrigiert ihr spielerisch: „Gut, gutter, am guttesten?“ – „Gut, besser, am besten!“',
  ],
  learn: 'Vergleichen und Steigerungsformen bilden.',
})
