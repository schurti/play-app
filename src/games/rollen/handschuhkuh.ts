import { defineGame } from '../types'

export default defineGame({
  id: 'handschuhkuh',
  title: 'Kuh melken',
  emoji: '🐮',
  category: 'rollen',
  minAge: 3,
  minutes: 15,
  items: ['Wasser', 'Eimer'],
  tags: ['gruppe'],
  place: 'beides',
  order: 490,
  steps: [
    'Füllt einen Gummihandschuh mit Wasser (etwas Milch macht es echter) und knotet ihn zu.',
    'Stecht mit einer Nadel kleine Löcher in die Fingerspitzen – das sind die Zitzen.',
    'Hängt den Handschuh an einen Stuhl oder Ast und stellt einen Eimer darunter.',
    'Das Kind melkt: Daumen und Zeigefinger oben zusammendrücken, dann nach unten streichen.',
  ],
  learn: 'Wissen über den Bauernhof und Fingerkraft.',
})
