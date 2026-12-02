import { defineGame } from '../types'

export default defineGame({
  id: 'energiekugeln',
  title: 'Energie-Kugeln',
  emoji: '🥥',
  category: 'kochen',
  minAge: 3,
  minutes: 20,
  items: ['Schüssel', 'Teller'],
  tags: ['allein', 'gruppe'],
  order: 290,
  steps: [
    'Mischt Haferflocken, eingeweichte Datteln, gemahlene Nüsse und etwas Kakao.',
    'Das Kind knetet alles mit den Händen gut durch.',
    'Rollt kleine Kugeln zwischen den Handflächen.',
    'Rollt sie in Kokosflocken. Kühl stellen – fertig ist das Znüni!',
  ],
  learn: 'Kneten, Formen und gesunde Süssigkeiten.',
  adultNote:
    'Nüsse weglassen, wenn jemand allergisch ist oder kleine Kinder mitessen.',
})
