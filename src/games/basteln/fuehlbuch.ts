import { defineGame } from '../types'

export default defineGame({
  id: 'fuehlbuch',
  title: 'Fühl-Buch',
  emoji: '🖐️',
  category: 'basteln',
  minAge: 4,
  minutes: 40,
  items: ['Karton', 'Leim', 'Watte', 'Alufolie', 'Schwamm'],
  tags: ['allein'],
  order: 650,
  steps: [
    'Schneidet gleich grosse Kartonseiten zu.',
    'Klebt auf jede Seite ein anderes Material: Watte, Alufolie, Schwamm, Stoff, Sandpapier, Wolle.',
    'Locht die Seiten und bindet sie mit Schnur zusammen.',
    'Ein tolles Geschenk für ein Baby oder zum Raten mit geschlossenen Augen.',
  ],
  learn: 'Tastsinn und Wörter für Oberflächen.',
})
