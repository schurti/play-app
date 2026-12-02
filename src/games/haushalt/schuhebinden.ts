import { defineGame } from '../types'

export default defineGame({
  id: 'schuhebinden',
  title: 'Schuhe binden lernen',
  emoji: '👟',
  category: 'haushalt',
  minAge: 5,
  minutes: 15,
  items: ['Schnur', 'Karton'],
  tags: ['allein'],
  order: 190,
  steps: [
    'Zeichnet einen Schuh auf Karton, stecht Löcher hinein und fädelt eine Schnur in zwei Farben ein.',
    'Übt den Hasenohren-Trick: Zwei Schlaufen machen, kreuzen, eine durchstecken, festziehen.',
    'Sprecht einen Vers dazu: „Zwei Hasenohren, sie kreuzen sich, eines hüpft ins Loch und zieht ganz fest.“',
    'Wenn es am Karton klappt, an den eigenen Schuhen probieren.',
  ],
  learn: 'Eine wichtige Fertigkeit Schritt für Schritt lernen.',
})
