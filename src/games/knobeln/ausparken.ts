import { defineGame } from '../types'

export default defineGame({
  id: 'ausparken',
  title: 'Ausparken',
  emoji: '🚗',
  category: 'knobeln',
  minAge: 3,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 550,
  steps: [
    'Wählt oben das Alter. Die Parkplätze passen sich danach von selbst an.',
    'Schiebt die Autos mit dem Finger vor und zurück, bis das rote Auto beim Pfeil hinausfahren kann. Antippen schiebt ein Auto so weit es geht.',
    'Die Kleinsten müssen ein oder zwei Autos wegschieben, später kommen Lastwagen und mehr Autos dazu.',
    'Ab 6 Jahren braucht es bis zu 14 Züge. Der Tipp 💡 zeigt, welches Auto als Nächstes fahren soll.',
  ],
  learn: 'Vorausplanen und in mehreren Schritten denken.',
  adultNote:
    'Ein Spiel am Bildschirm: Danach baut ihr mit Spielzeugautos ein echtes Parkhaus.',
  tool: 'parking',
  realGame: 'parkhaus',
})
