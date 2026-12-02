import { defineGame } from '../types'

export default defineGame({
  id: 'kettenreaktion',
  title: 'Ketten-Reaktion',
  emoji: '🔁',
  category: 'bauen',
  minAge: 6,
  minutes: 45,
  items: ['Bausteine', 'Murmeln', 'Bücher', 'WC-Rollen', 'Ball'],
  tags: ['gruppe'],
  order: 270,
  steps: [
    'Baut eine Maschine, bei der ein Ding das nächste anstösst.',
    'Eine Murmel rollt eine Rampe hinunter, stösst Dominosteine um, die letzte schubst einen Ball, der eine Becherpyramide umwirft.',
    'Testet jeden Abschnitt einzeln, dann alles zusammen.',
    'Filmt die perfekte Durchfahrt!',
  ],
  learn: 'Ursache und Wirkung, Ausdauer und Tüfteln.',
})
