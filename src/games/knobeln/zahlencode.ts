import { defineGame } from '../types'

export default defineGame({
  id: 'zahlencode',
  title: 'Zahlen-Geheimcode',
  emoji: '🔐',
  category: 'knobeln',
  minAge: 6,
  minutes: 20,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'gruppe'],
  order: 270,
  steps: [
    'Schreibt das Alphabet auf und darunter die Zahlen: A=1, B=2, C=3 …',
    'Ihr schreibt eine geheime Nachricht in Zahlen: 8-1-12-12-15.',
    'Das Kind entschlüsselt sie mit der Tabelle.',
    'Dann schreibt es selbst eine Nachricht für euch.',
  ],
  learn: 'Zuordnen, Buchstaben und Zahlen üben.',
  variants: 'Profis erfinden einen eigenen Code mit Symbolen.',
})
