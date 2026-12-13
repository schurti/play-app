import { defineGame } from '../types'

export default defineGame({
  id: 'wasistweg',
  title: 'Was ist weg?',
  emoji: '🙈',
  category: 'knobeln',
  minAge: 2,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 520,
  steps: [
    'Wählt oben das Alter. Die Aufgaben passen sich danach von selbst an.',
    'Schaut euch die Dinge auf dem Tablett gut an und tippt dann auf „Augen zu“.',
    'Danach fehlt etwas: Was ist weg? Die Kleinsten sehen noch, wo es lag.',
    'Mit 5 Jahren tauschen auch einmal zwei Dinge den Platz, ab 6 Jahren sind zwei Dinge weg.',
  ],
  learn: 'Genau hinschauen und sich Dinge merken.',
  adultNote:
    'Ein Spiel am Bildschirm: Danach spielt ihr es mit einem echten Tablett und einem Tuch.',
  tool: 'kim',
  realGame: 'kim',
})
