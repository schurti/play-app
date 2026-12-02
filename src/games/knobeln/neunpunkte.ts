import { defineGame } from '../types'

export default defineGame({
  id: 'neunpunkte',
  title: 'Neun-Punkte-Rätsel',
  emoji: '✏️',
  category: 'knobeln',
  minAge: 6,
  minutes: 10,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 310,
  steps: [
    'Malt neun Punkte in drei Reihen zu je drei.',
    'Aufgabe: Verbinde alle Punkte mit vier geraden Strichen, ohne den Stift abzusetzen.',
    'Viele Versuche auf viel Papier! Tipp, wenn es nicht klappt: Die Striche dürfen über das Quadrat hinausgehen.',
    'Wer es geschafft hat, stellt das Rätsel jemand anderem.',
  ],
  learn: 'Um die Ecke denken und dranbleiben.',
})
