import { defineGame } from '../types'

export default defineGame({
  id: 'zebrastreifen',
  title: 'Zebrastreifen-Training',
  emoji: '🦓',
  category: 'lernen',
  minAge: 3,
  minutes: 15,
  items: ['Klebeband', 'Papier'],
  tags: ['gruppe'],
  order: 760,
  steps: [
    'Klebt mit Klebeband einen Zebrastreifen auf den Boden.',
    'Ein Erwachsener ist das Auto und fährt mit Brumm-Geräuschen vorbei.',
    'Das Kind übt: Am Rand stehen bleiben, links-rechts-links schauen, warten, bis das Auto steht, Blickkontakt – dann laufen.',
    'Tauscht die Rollen: Jetzt fährt das Kind Auto.',
  ],
  learn: 'Sicheres Verhalten im Strassenverkehr.',
  adultNote: 'Danach draussen an einem echten, ruhigen Zebrastreifen üben.',
})
