import { defineGame } from '../types'

export default defineGame({
  id: 'schilderjagd',
  title: 'Verkehrsschilder-Jagd',
  emoji: '🚦',
  category: 'unterwegs',
  minAge: 4,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  place: 'beides',
  order: 170,
  steps: [
    'Malt vor der Fahrt oder dem Spaziergang fünf Verkehrsschilder auf einen Zettel: Stopp, Fussgängerstreifen, Velo, Kinder, Parkplatz.',
    'Wer ein Schild entdeckt, ruft es und darf es abhaken.',
    'Fragt bei jedem Schild: Was bedeutet es? Was müssen Autos, Velos oder Fussgänger tun?',
    'Erfindet zum Schluss ein eigenes Schild: „Achtung, Glace-Zone!“',
  ],
  learn: 'Verkehrszeichen kennen und verstehen.',
})
