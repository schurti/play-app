import { defineGame } from '../types'

export default defineGame({
  id: 'bilderpartitur',
  title: 'Bilder-Noten',
  emoji: '🎼',
  category: 'musik',
  minAge: 5,
  minutes: 20,
  items: ['Papier', 'Stifte', 'Töpfe'],
  tags: ['gruppe'],
  order: 480,
  steps: [
    'Erfindet Zeichen für Klänge: Punkt = kurzer Ton, Strich = langer Ton, Zickzack = rasseln, grosser Kreis = laut.',
    'Zeichnet eine Reihe von Zeichen auf ein langes Papier.',
    'Jeder spielt mit einem Instrument oder der Stimme, was er sieht. Ein Dirigent zeigt mit dem Finger mit.',
    'Dann komponiert das Kind ein eigenes Stück.',
  ],
  learn: 'Klänge aufschreiben und lesen – wie echte Musiker.',
})
