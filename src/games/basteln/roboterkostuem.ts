import { defineGame } from '../types'

export default defineGame({
  id: 'roboterkostuem',
  title: 'Roboter-Kostüm',
  emoji: '🤖',
  category: 'basteln',
  minAge: 4,
  minutes: 45,
  items: ['Karton', 'Alufolie', 'Verpackungen', 'Klebeband', 'Stifte'],
  tags: ['allein'],
  order: 530,
  steps: [
    'Nehmt einen grossen Karton, schneidet Löcher für Kopf und Arme.',
    'Klebt Deckel, Rollen und Alufolie als Knöpfe, Antennen und Schalter auf.',
    'Malt Anzeigen und Lämpchen.',
    'Ein kleiner Karton wird der Helm. Ab jetzt spricht das Kind mit Roboterstimme!',
  ],
  learn: 'Gestalten mit Abfallmaterial und Rollenspiel.',
})
