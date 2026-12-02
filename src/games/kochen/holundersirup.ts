import { defineGame } from '../types'

export default defineGame({
  id: 'holundersirup',
  title: 'Holunderblüten-Sirup',
  emoji: '🌼',
  category: 'kochen',
  minAge: 5,
  minutes: 30,
  items: ['Zitrone', 'Schüssel', 'Wasser', 'PET-Flasche'],
  tags: ['gruppe'],
  seasons: ['fruehling', 'sommer'],
  order: 380,
  steps: [
    'Pflückt an einem sonnigen Tag Holunderblüten-Dolden.',
    'Schüttelt Käferchen aus und legt die Blüten mit Zitronenscheiben in eine Schüssel mit Wasser.',
    'Zugedeckt zwei Tage ziehen lassen, dann absieben.',
    'Ein Erwachsener kocht den Saft mit Zucker auf und füllt ihn in saubere Flaschen.',
  ],
  learn: 'Pflanzen erkennen und Sirup selbst herstellen.',
  adultNote:
    'Nur Schwarzen Holunder verwenden, den ein Erwachsener sicher erkennt.',
})
