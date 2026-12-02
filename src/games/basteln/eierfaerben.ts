import { defineGame } from '../types'

export default defineGame({
  id: 'eierfaerben',
  title: 'Eier färben mit Naturfarben',
  emoji: '🥚',
  category: 'basteln',
  minAge: 4,
  minutes: 60,
  items: ['Ei', 'Töpfe', 'Essig & Natron', 'Wasser'],
  tags: ['gruppe'],
  seasons: ['fruehling'],
  occasions: ['ostern'],
  order: 520,
  steps: [
    'Kocht in Töpfen Farbbäder: Zwiebelschalen (braun), Rotkabis (blau), Kurkuma (gelb), Randen (rosa) mit einem Schuss Essig.',
    'Legt gekochte Eier hinein und wartet.',
    'Für Muster: Vorher Blätter auf die Eier legen und mit einem Strumpf festbinden.',
    'Reibt die fertigen Eier mit etwas Öl ein, damit sie glänzen.',
  ],
  learn: 'Natürliche Farbstoffe entdecken und Traditionen pflegen.',
  adultNote: 'Heisses Wasser übernehmen Erwachsene.',
})
