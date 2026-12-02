import { defineGame } from '../types'

export default defineGame({
  id: 'grossesbringtbei',
  title: 'Grosse Lehrerin, kleiner Schüler',
  emoji: '👩‍🏫',
  category: 'geschwister',
  minAge: 4,
  minutes: 20,
  items: [],
  tags: ['gruppe'],
  order: 170,
  steps: [
    'Das ältere Kind wählt etwas, das es gut kann: einen Purzelbaum, einen Turm bauen, einen Buchstaben schreiben.',
    'Es überlegt, wie es das dem jüngeren Kind erklärt – Schritt für Schritt und mit Geduld.',
    'Das jüngere Kind probiert, das ältere hilft und lobt.',
    'Danach erzählen beide: Was war schwierig beim Erklären? Was beim Lernen?',
  ],
  learn: 'Erklären, Geduld und Stolz für beide.',
})
