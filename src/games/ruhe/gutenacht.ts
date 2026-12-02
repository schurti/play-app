import { defineGame } from '../types'

export default defineGame({
  id: 'gutenacht',
  title: 'Gute Nacht, Zimmer',
  emoji: '😴',
  category: 'ruhe',
  minAge: 2,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 460,
  steps: [
    'Bevor das Licht ausgeht, sagt das Kind allen Dingen im Zimmer Gute Nacht.',
    '„Gute Nacht, Lampe. Gute Nacht, Teddy. Gute Nacht, Fenster. Gute Nacht, Mond.“',
    'Ihr flüstert dabei immer leiser.',
    'Zum Schluss: „Gute Nacht, Geräusche überall.“',
  ],
  learn: 'Ein ruhiges Abendritual und Wörter wiederholen.',
})
