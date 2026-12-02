import { defineGame } from '../types'

export default defineGame({
  id: 'erfindung',
  title: 'Erfinder-Werkstatt',
  emoji: '💡',
  category: 'papier',
  minAge: 5,
  minutes: 20,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 440,
  steps: [
    'Überlegt: Was nervt im Alltag? Zähneputzen, Aufräumen, Schuhe binden?',
    'Das Kind erfindet eine Maschine dafür und zeichnet sie mit allen Knöpfen und Teilen.',
    'Es erklärt: Wie funktioniert die Maschine? Was passiert, wenn man diesen Knopf drückt?',
    'Gebt der Erfindung einen Namen.',
  ],
  learn: 'Probleme lösen und Fantasie zeichnen.',
})
