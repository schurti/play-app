import { defineGame } from '../types'

export default defineGame({
  id: 'rollsteh',
  title: 'Rollt es oder steht es?',
  emoji: '🎳',
  category: 'lernen',
  minAge: 3,
  minutes: 15,
  items: ['Ball', 'Bausteine', 'WC-Rollen', 'Verpackungen'],
  tags: ['allein', 'gruppe'],
  order: 710,
  steps: [
    'Sammelt Dinge mit verschiedenen Formen: Ball, Würfel, Schachteln, Rollen, Dosen.',
    'Legt ein Brett oder einen Karton schräg als Rampe.',
    'Vermutet zuerst: Rollt es, rutscht es oder bleibt es stehen? Dann ausprobieren.',
    'Sortiert in drei Haufen. Was haben die Roller gemeinsam?',
  ],
  learn: 'Körperformen wie Kugel, Würfel und Zylinder entdecken.',
})
