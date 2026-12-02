import { defineGame } from '../types'

export default defineGame({
  id: 'umarmungen',
  title: 'Umarmungs-Arten',
  emoji: '🤗',
  category: 'gefuehle',
  minAge: 2,
  minutes: 5,
  items: [],
  tags: ['gruppe'],
  order: 220,
  steps: [
    'Erfindet zusammen verschiedene Umarmungen.',
    'Die Bären-Umarmung (ganz fest), die Schmetterlings-Umarmung (ganz zart), die Sandwich-Umarmung (zu dritt), die Rücken-Umarmung.',
    'Gebt jeder Umarmung einen Namen.',
    'Am Morgen oder zum Gute-Nacht-Sagen darf das Kind wählen, welche es heute möchte.',
  ],
  learn: 'Nähe, Zuneigung und eigene Wünsche ausdrücken.',
  variants:
    'Wichtig: Wer nicht umarmt werden möchte, darf Nein sagen – dann gibt es ein High Five.',
})
