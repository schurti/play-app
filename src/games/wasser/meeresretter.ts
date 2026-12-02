import { defineGame } from '../types'

export default defineGame({
  id: 'meeresretter',
  title: 'Meeres-Retter',
  emoji: '🐢',
  category: 'wasser',
  minAge: 4,
  minutes: 20,
  items: ['Schüssel', 'Wasser', 'Öl', 'Schwamm', 'Spülmittel'],
  tags: ['gruppe'],
  order: 310,
  steps: [
    'Füllt eine Schüssel mit Wasser und setzt Spielzeug-Meerestiere und Federn hinein.',
    'Giesst etwas Öl dazu: Das ist eine Ölpest.',
    'Versucht das Öl mit Schwamm, Löffel und Watte zu entfernen. Wie gut klappt es?',
    'Wascht die Tiere mit Spülmittel. Sprecht darüber, warum Meere sauber bleiben müssen.',
  ],
  learn: 'Umweltschutz verstehen und Lösungen ausprobieren.',
})
