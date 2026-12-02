import { defineGame } from '../types'

export default defineGame({
  id: 'schablonen',
  title: 'Schablonen-Bild',
  emoji: '⭐',
  category: 'malen',
  minAge: 4,
  minutes: 20,
  items: ['Karton', 'Farbe', 'Schwamm', 'Papier'],
  tags: ['allein'],
  order: 470,
  steps: [
    'Schneidet aus dünnem Karton eine Form aus: einen Stern, ein Herz, einen Fisch. Das Loch ist die Schablone.',
    'Legt die Schablone auf Papier und tupft mit einem Schwammstück Farbe hinein.',
    'Vorsichtig abheben – die Form ist scharf und sauber.',
    'Mehrmals in verschiedenen Farben wiederholen, auch übereinander.',
  ],
  learn: 'Formen gestalten und Muster planen.',
})
