import { defineGame } from '../types'

export default defineGame({
  id: 'schneekugel',
  title: 'Schneekugel',
  emoji: '☃️',
  category: 'basteln',
  minAge: 5,
  minutes: 30,
  items: ['Gläser', 'Wasser', 'Leim'],
  tags: ['allein'],
  seasons: ['winter'],
  order: 660,
  steps: [
    'Klebt eine kleine Figur innen auf den Deckel eines Konfitürenglases.',
    'Füllt das Glas mit Wasser, einem Schuss Glycerin und Glitzer.',
    'Dreht den Deckel gut zu und dichtet ihn mit Leim ab.',
    'Umdrehen, schütteln – es schneit!',
  ],
  learn: 'Gestalten und Staunen über schwebenden Glitzer.',
})
