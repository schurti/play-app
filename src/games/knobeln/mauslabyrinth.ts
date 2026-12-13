import { defineGame } from '../types'

export default defineGame({
  id: 'mauslabyrinth',
  title: 'Maus-Labyrinth',
  emoji: '🐭',
  category: 'knobeln',
  minAge: 2,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 510,
  steps: [
    'Wählt oben das Alter. Die Labyrinthe passen sich danach von selbst an.',
    'Fahrt mit dem Finger von der Maus zum Käse. Zurückfahren macht den Weg wieder kürzer.',
    'Die Kleinsten folgen einem breiten Weg ohne Abzweigungen, mit 4 und 5 Jahren gibt es Sackgassen.',
    'Ab 6 Jahren ist beim Käse eine Tür: Zuerst muss die Maus den Schlüssel holen. Der Tipp 💡 zeigt den Weg.',
  ],
  learn: 'Vorausschauen, Wege planen und die Feinmotorik üben.',
  adultNote:
    'Ein Spiel am Bildschirm: Danach zeichnet ihr selber ein Labyrinth auf Papier.',
  tool: 'maze',
  realGame: 'labyrinth',
})
