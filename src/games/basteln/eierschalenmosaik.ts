import { defineGame } from '../types'

export default defineGame({
  id: 'eierschalenmosaik',
  title: 'Eierschalen-Mosaik',
  emoji: '🥚',
  category: 'basteln',
  minAge: 4,
  minutes: 30,
  items: ['Ei', 'Farbe', 'Leim', 'Papier'],
  tags: ['allein', 'leise'],
  seasons: ['fruehling'],
  order: 730,
  steps: [
    'Sammelt Eierschalen, wascht sie und lasst sie trocknen.',
    'Färbt sie mit Wasserfarbe in verschiedenen Farben.',
    'Zeichnet ein einfaches Bild vor und streicht Leim auf eine Fläche.',
    'Legt die zerbrochenen Schalenstücke wie ein Mosaik auf den Leim.',
  ],
  learn: 'Feinmotorik und Wiederverwerten.',
})
