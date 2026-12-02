import { defineGame } from '../types'

export default defineGame({
  id: 'spiralschlange',
  title: 'Tanzende Spiral-Schlange',
  emoji: '🐍',
  category: 'basteln',
  minAge: 5,
  minutes: 15,
  items: ['Papier', 'Stifte', 'Schnur'],
  tags: ['allein'],
  order: 690,
  steps: [
    'Zeichnet eine Spirale auf ein Blatt und malt sie wie eine Schlange an.',
    'Schneidet die Spirale entlang der Linie aus.',
    'Bindet am Kopf in der Mitte eine Schnur fest.',
    'Haltet die Schlange über eine Heizung: Sie dreht sich von alleine! Warme Luft steigt nach oben.',
  ],
  learn: 'Schneiden auf der Linie und warme Luft entdecken.',
})
